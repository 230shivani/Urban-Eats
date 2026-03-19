import React, { useEffect, useState } from 'react';
import Breadcrumb from '../../Components/shared/BreadCrumb';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../../utils/axiosInstance';

interface ComplaintForm {
  userId: string;
  orderId: string;
  email: string;
  phone: string;
  name: string;
  subject?: string;
  message: string;
}

interface FieldErrors {
  userId?: string;
  orderId?: string;
  email?: string;
  phone?: string;
  name?: string;
  subject?: string;
  message?: string;
  general?: string;
}

const initialForm: ComplaintForm = {
  userId: '',
  orderId: '',
  email: '',
  phone: '',
  name: '',
  subject: '',
  message: ''
};

const Complaint: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<ComplaintForm>(initialForm);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  
  // Prefill logic:

  useEffect(() => {
    const candidates = {
      userId: ['userid', 'userId', 'id', 'user_id', 'uid', 'user_id_local'],
      name: ['name', 'fullname', 'fullName', 'user_name', 'username', 'displayName'],
      email: ['email', 'userEmail', 'emailAddress', 'user_email'],
      phone: ['phone', 'mobile', 'mobileNumber', 'phoneNumber', 'contact', 'contactNumber']
    };

    const findInLocalStorage = (keys: string[]) => {
      for (const k of keys) {
        const v = localStorage.getItem(k);
        if (v && v.trim() !== '') return { key: k, value: v };
      }
      return null;
    };

    const detected: { [K in keyof ComplaintForm]?: { key: string; value: string } } = {};

    (Object.keys(candidates) as Array<keyof typeof candidates>).forEach((field) => {
      const found = findInLocalStorage(candidates[field]);
      if (found) detected[field as keyof ComplaintForm] = found;
    });

    const prefill: Partial<ComplaintForm> = {};
    if (detected.userId) prefill.userId = detected.userId.value;
    if (detected.name) prefill.name = detected.name.value;
    if (detected.email) prefill.email = detected.email.value;
    if (detected.phone) prefill.phone = detected.phone.value;

    setFormData(prev => ({ ...prev, ...prefill }));

    
    console.info('Complaint form prefill - detected localStorage keys:', detected);
  }, []);

  // --- Validation helpers ---
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneDigitsRegex = /^\d{10}$/; 

  const validateField = (name: keyof ComplaintForm, value: string): string | undefined => {
    switch (name) {
      case 'userId':
        if (!value.trim()) return 'User ID is required.';
        if (value.trim().length < 3) return 'User ID must be at least 3 characters.';
        return undefined;
      case 'orderId':
        if (!value.trim()) return 'Order ID is required.';
        return undefined;
      case 'email':
        if (!value.trim()) return 'Email is required.';
        if (!emailRegex.test(value)) return 'Invalid email address.';
        return undefined;
      case 'phone':
        if (!value.trim()) return 'Mobile number is required.';
        if (!phoneDigitsRegex.test(value)) return 'Mobile number must be 10 digits.';
        return undefined;
      case 'name':
        if (!value.trim()) return 'Name is required.';
        if (value.trim().length < 2) return 'Name must be at least 2 characters.';
        return undefined;
      case 'subject':
        if (value && value.trim().length > 0 && value.trim().length < 3) return 'Subject is too short.';
        return undefined;
      case 'message':
        if (!value.trim()) return 'Complaint message is required.';
        if (value.trim().length < 10) return 'Message must be at least 10 characters.';
        return undefined;
      default:
        return undefined;
    }
  };

  const validateAll = (data: ComplaintForm): FieldErrors => {
    const newErrors: FieldErrors = {};
    (Object.keys(data) as (keyof ComplaintForm)[]).forEach(key => {
      const e = validateField(key, (data as any)[key] ?? '');
      if (e) newErrors[key] = e;
    });
    return newErrors;
  };

  // --- Handlers ---
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    const fieldError = validateField(name as keyof ComplaintForm, value);
    setErrors(prev => ({ ...prev, [name]: fieldError }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validation = validateAll(formData);
    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      return;
    }

    setLoading(true);
    setSuccess(false);

    try {
      const payload = {
        userId: formData.userId.trim(),
        orderId: formData.orderId.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        name: formData.name.trim(),
        subject: formData.subject?.trim(),
        message: formData.message.trim()
      };

      await axiosInstance.post('complaints', payload);

      setSuccess(true);
      setFormData(initialForm);
      setErrors({});

      setTimeout(() => {
        navigate('/');
      }, 2000);
    } catch (err: any) {
      if (err?.response?.data) {
        const data = err.response.data;
        if (data.errors && typeof data.errors === 'object') {
          const serverFieldErrors: FieldErrors = {};
          Object.keys(data.errors).forEach((k) => {
            (serverFieldErrors as any)[k] = data.errors[k];
          });
          setErrors(prev => ({ ...prev, ...serverFieldErrors }));
        } else if (data.message) {
          setErrors(prev => ({ ...prev, general: data.message }));
        } else {
          setErrors(prev => ({ ...prev, general: 'Something went wrong. Please try again later.' }));
        }
      } else {
        setErrors(prev => ({ ...prev, general: 'Network error. Please check connection.' }));
      }
    } finally {
      setLoading(false);
    }
  };

  const isFormInvalid = (): boolean => {
    const requiredChecks = [
      !formData.name.trim(),
      !formData.email.trim(),
      !formData.phone.trim(),
      !formData.orderId.trim(),
      !formData.userId.trim(),
      !formData.message.trim()
    ];
    if (requiredChecks.some(Boolean)) return true;
    if (Object.values(errors).some(Boolean)) return true;
    return false;
  };

  return (
    <>
      <Breadcrumb title="Complaint" paths={[{ name: 'Home', url: '/' }, { name: 'Complaint' }]} />

      <section className="bg-gray-100 py-10 min-h-screen">
        <div className="mx-auto px-4 sm:px-6 lg:px-12 max-w-[1600px]">
          <div className="mx-auto max-w-2xl">
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              {success && (
                <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded">
                  Your complaint has been submitted successfully. We will get back to you soon.
                </div>
              )}

              {errors.general && (
                <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
                  {errors.general}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                    Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onBlur={(e) => setErrors(prev => ({ ...prev, name: validateField('name', e.target.value) }))}
                    className={`mt-1 block w-full rounded-md border ${errors.name ? 'border-red-500' : 'border-gray-300'} shadow-sm focus:ring-2 focus:ring-red-500 focus:border-red-500`}
                    placeholder="Your full name"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {errors.name && <p id="name-error" className="mt-1 text-sm text-red-600">{errors.name}</p>}
                </div>

                {/*Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                    Email <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={(e) => setErrors(prev => ({ ...prev, email: validateField('email', e.target.value) }))}
                    className={`mt-1 block w-full rounded-md border ${errors.email ? 'border-red-500' : 'border-gray-300'} shadow-sm focus:ring-2 focus:ring-red-500 focus:border-red-500`}
                    placeholder="you@example.com"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {errors.email && <p id="email-error" className="mt-1 text-sm text-red-600">{errors.email}</p>}
                </div>

                {/* Mobile Number */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                    Mobile Number <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    onBlur={(e) => setErrors(prev => ({ ...prev, phone: validateField('phone', e.target.value) }))}
                    className={`mt-1 block w-full rounded-md border ${errors.phone ? 'border-red-500' : 'border-gray-300'} shadow-sm focus:ring-2 focus:ring-red-500 focus:border-red-500`}
                    placeholder="10 digit mobile number"
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? 'phone-error' : undefined}
                  />
                  {errors.phone && <p id="phone-error" className="mt-1 text-sm text-red-600">{errors.phone}</p>}
                </div>

                {/*Order ID */}
                <div>
                  <label htmlFor="orderId" className="block text-sm font-medium text-gray-700">
                    Order ID <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    id="orderId"
                    name="orderId"
                    value={formData.orderId}
                    onChange={handleChange}
                    onBlur={(e) => setErrors(prev => ({ ...prev, orderId: validateField('orderId', e.target.value) }))}
                    className={`mt-1 block w-full rounded-md border ${errors.orderId ? 'border-red-500' : 'border-gray-300'} shadow-sm focus:ring-2 focus:ring-red-500 focus:border-red-500`}
                    placeholder="Enter related Order ID"
                    aria-invalid={!!errors.orderId}
                    aria-describedby={errors.orderId ? 'orderId-error' : undefined}
                  />
                  {errors.orderId && <p id="orderId-error" className="mt-1 text-sm text-red-600">{errors.orderId}</p>}
                </div>

                {/*User ID (readonly) */}
                <div>
                  <label htmlFor="userId" className="block text-sm font-medium text-gray-700">
                    User ID <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    id="userId"
                    name="userId"
                    value={formData.userId}
                    readOnly
                    onChange={() => {}}
                    className={`mt-1 block w-full rounded-md border bg-gray-50 ${errors.userId ? 'border-red-500' : 'border-gray-300'} shadow-sm`}
                    placeholder="Auto-filled user id"
                    aria-invalid={!!errors.userId}
                    aria-describedby={errors.userId ? 'userId-error' : undefined}
                  />
                  {errors.userId && <p id="userId-error" className="mt-1 text-sm text-red-600">{errors.userId}</p>}
                </div>

                {/*Subject (optional) */}
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700">
                    Subject <span className="text-gray-400 text-sm">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    onBlur={(e) => setErrors(prev => ({ ...prev, subject: validateField('subject', e.target.value) }))}
                    className={`mt-1 block w-full rounded-md border ${errors.subject ? 'border-red-500' : 'border-gray-300'} shadow-sm focus:ring-2 focus:ring-red-500 focus:border-red-500`}
                    placeholder="Short subject (optional)"
                    aria-invalid={!!errors.subject}
                    aria-describedby={errors.subject ? 'subject-error' : undefined}
                  />
                  {errors.subject && <p id="subject-error" className="mt-1 text-sm text-red-600">{errors.subject}</p>}
                </div>

                {/*Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                    Complaint Message <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={(e) => setErrors(prev => ({ ...prev, message: validateField('message', e.target.value) }))}
                    className={`mt-1 block w-full rounded-md border ${errors.message ? 'border-red-500' : 'border-gray-300'} shadow-sm focus:ring-2 focus:ring-red-500 focus:border-red-500`}
                    placeholder="Describe the issue in detail..."
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                  />
                  {errors.message && <p id="message-error" className="mt-1 text-sm text-red-600">{errors.message}</p>}
                </div>

                <div>
                  <button
                    type="submit"
                    disabled={loading || isFormInvalid()}
                    className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 ${
                      (loading || isFormInvalid()) ? 'opacity-75 cursor-not-allowed' : ''
                    }`}
                  >
                    {loading ? 'Submitting...' : 'Submit Complaint'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Complaint;
