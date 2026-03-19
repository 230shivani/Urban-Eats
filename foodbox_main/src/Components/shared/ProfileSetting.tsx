import React, { useEffect, useState } from "react";
import axiosInstance from '../../utils/axiosInstance';
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import { RootState } from "../../store/store";

interface UserProfile {
  userid: string;
  username: string;
  name: string;
  email: string;
  mobile: string;
  usertype: string;
  restaurant_id?: string;
  profile_url?: string;
  created_on: string;
}

interface FormData {
  name: string;
  email: string;
  mobile: string;
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

const ProfileSetting: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const userId = user?.userId;
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [offlineMode, setOfflineMode] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    mobile: "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const apiUrl: string = import.meta.env.VITE_API_BASE_URL;

  useEffect(() => {
    if (userId) {
      fetchProfile();
    }
  }, [userId]);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get(`users/profile/${userId}`);
      const profileData = response.data;
      setProfile(profileData);
      setFormData({
        name: profileData.name || "",
        email: profileData.email || "",
        mobile: profileData.mobile || "",
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
      });
      // cache profile locally so UI can show when backend is not reachable
      try {
        localStorage.setItem('profile_cache', JSON.stringify(profileData));
      } catch {}
    } catch (error) {
      console.error("Error fetching profile:", error);
      // enter offline mode: try to load cached profile if available
      setOfflineMode(true);
      toast.error("Cannot connect to server - you may be offline.");
      try {
        const cached = localStorage.getItem('profile_cache');
        if (cached) {
          const cachedProfile = JSON.parse(cached) as UserProfile;
          // don't mark as live profile, but show cached values
          setProfile(cachedProfile);
          setFormData({
            name: cachedProfile.name || "",
            email: cachedProfile.email || "",
            mobile: cachedProfile.mobile || "",
            currentPassword: "",
            newPassword: "",
            confirmPassword: ""
          });
        }
      } catch (e) {
        console.warn('No cached profile available', e);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleUpdateProfile = async (field: string) => {
    try {
      setUpdating(true);
      
      let updateData: any = {
        userid: userId
      };

      if (field === 'password') {
        if (!formData.currentPassword) {
          toast.error("Please enter your current password");
          return;
        }
        if (!formData.newPassword) {
          toast.error("Please enter a new password");
          return;
        }
        if (formData.newPassword !== formData.confirmPassword) {
          toast.error("New passwords do not match");
          return;
        }
        if (formData.newPassword.length < 6) {
          toast.error("Password must be at least 6 characters long");
          return;
        }
        
        updateData.currentPassword = formData.currentPassword;
        updateData.newPassword = formData.newPassword;
      } else {
        updateData[field] = formData[field as keyof FormData];
      }

      const response = await axiosInstance.put(`users/update-profile`, updateData);
      
      if (response.data.user) {
        setProfile(response.data.user);
      }
      
      toast.success(response.data.message);
      
      // Reset password fields after successful update
      if (field === 'password') {
        setFormData(prev => ({
          ...prev,
          currentPassword: "",
          newPassword: "",
          confirmPassword: ""
        }));
      }
      
      setActiveSection(null);
      
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || "Cannot update profile - server unreachable. Please check your connection and try again.";
      toast.error(errorMessage);
    } finally {
      setUpdating(false);
    }
  };

  const toggleSection = (section: string) => {
    setActiveSection(activeSection === section ? null : section);
  };

  const resetField = (field: string) => {
    if (field === 'password') {
      setFormData(prev => ({
        ...prev,
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: profile?.[field as keyof UserProfile] || ""
      }));
    }
  };

  const ChevronDown = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-5 h-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  );

  const ChevronUp = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-5 h-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
    </svg>
  );

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[200px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
      </div>
    );
  }

  // If profile not found and we're not offline (i.e. fetch succeeded but returned nothing), show not found.
  if (!profile && !offlineMode) {
    return (
      <div className="text-center text-gray-500 py-8">
        <p>Profile not found</p>
      </div>
    );
  }

  const profileFields = [
    {
      key: 'name',
      label: 'Name',
      type: 'text',
      value: profile?.name ?? '',
      description: 'Update your display name'
    },
    {
      key: 'email',
      label: 'Email',
      type: 'email',
      value: profile?.email ?? '',
      description: 'Update your email address for notifications'
    },
    {
      key: 'mobile',
      label: 'Mobile',
      type: 'tel',
      value: profile?.mobile ?? '',
      description: 'Update your mobile number for contact'
    },
    {
      key: 'password',
      label: 'Password',
      type: 'password',
      value: '••••••••',
      description: 'Update your login password'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Profile Settings</h2>
      
      {/* Profile Overview */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
            <span className="text-2xl font-bold text-red-600">
              {(profile?.name?.charAt(0) ?? '').toUpperCase()}
            </span>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-800">{profile?.name ?? ''}</h3>
            <p className="text-gray-600">{profile?.email ?? ''}</p>
            <p className="text-sm text-gray-500 capitalize">{profile?.usertype ?? ''} Account</p>
          </div>
        </div>
      </div>

      {/* Profile Fields */}
      <div className="space-y-4">
        {profileFields.map((field) => {
          const isActive = activeSection === field.key;
          
          return (
            <div key={field.key} className="border rounded-lg shadow-sm bg-white">
              {/* Header */}
              <button
                className="w-full flex justify-between items-center px-6 py-4 bg-gray-50 hover:bg-gray-100 transition-colors"
                onClick={() => toggleSection(field.key)}
              >
                <div className="text-left">
                  <span className="font-medium text-gray-900">{field.label}</span>
                  <p className="text-sm text-gray-600 mt-1">{field.description}</p>
                </div>
                {isActive ? <ChevronUp /> : <ChevronDown />}
              </button>

              {/* Expanded Content */}
              <div
                className={`transition-all duration-300 ${
                  isActive ? "max-h-screen opacity-100" : "max-h-0 opacity-0 overflow-hidden"
                }`}
              >
                <div className="p-6 space-y-4 bg-white">
                  <div className="mb-4">
                    <p className="text-sm text-gray-600 mb-2">
                      Current {field.label}: {field.key === 'password' ? '••••••••' : field.value}
                    </p>
                  </div>
                  
                  <div className="space-y-4">
                    {field.key === 'password' ? (
                      <>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Current Password
                          </label>
                          <input
                            type="password"
                            name="currentPassword"
                            placeholder="Enter current password..."
                            value={formData.currentPassword}
                            onChange={handleInputChange}
                            disabled={offlineMode}
                            className="block w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-red-500 focus:border-red-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            New Password
                          </label>
                          <input
                            type="password"
                            name="newPassword"
                            placeholder="Enter new password..."
                            value={formData.newPassword}
                            onChange={handleInputChange}
                            disabled={offlineMode || !formData.currentPassword}
                            className={`block w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-red-500 focus:border-red-500 ${
                              (offlineMode || !formData.currentPassword) ? 'bg-gray-100 cursor-not-allowed' : ''
                            }`}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Confirm New Password
                          </label>
                          <input
                            type="password"
                            name="confirmPassword"
                            placeholder="Confirm new password..."
                            value={formData.confirmPassword}
                            onChange={handleInputChange}
                            disabled={offlineMode || !formData.newPassword}
                            className={`block w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-red-500 focus:border-red-500 ${
                              (offlineMode || !formData.newPassword) ? 'bg-gray-100 cursor-not-allowed' : ''
                            }`}
                          />
                        </div>
                      </>
                    ) : (
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            New {field.label}
                          </label>
                          <input
                            type={field.type}
                            name={field.key}
                            placeholder={`Enter new ${field.label.toLowerCase()}...`}
                            value={formData[field.key as keyof FormData]}
                            onChange={handleInputChange}
                            disabled={offlineMode}
                            className="block w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-red-500 focus:border-red-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
                          />
                        </div>
                    )}
                  </div>
                  
                  <div className="flex justify-between items-center pt-4 border-t">
                    <button
                      onClick={() => resetField(field.key)}
                      disabled={offlineMode}
                      className="text-gray-600 hover:text-gray-800 px-3 py-1 border border-gray-300 rounded-md transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      Reset
                    </button>
                    <button
                      onClick={() => handleUpdateProfile(field.key)}
                      disabled={updating || offlineMode}
                      className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                    >
                      {updating ? 'Saving...' : 'Save Changes'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProfileSetting;
