import React, { useEffect, useState } from 'react';
import axiosInstance from '../../utils/axiosInstance';
import { toast } from 'react-toastify';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  adminUserId: number | string; // userid from backend
  currentName?: string;
  currentEmail?: string;
  currentMobile?: string;
  currentPassword?: string;
  onSaved?: () => void;
}

const AdminCredentialsModal: React.FC<Props> = ({
  isOpen,
  onClose,
  adminUserId,
  currentName = '',
  currentEmail = '',
  currentMobile = '',
  currentPassword = '',
  onSaved,
}) => {
  const [name, setName] = useState(currentName);
  const [email, setEmail] = useState(currentEmail);
  const [mobile, setMobile] = useState(currentMobile);
  const [password, setPassword] = useState('');
  const [originalPassword, setOriginalPassword] = useState<string | undefined>(undefined);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setName(currentName);
    setEmail(currentEmail);
    setMobile(currentMobile);
    setPassword('');
    setOriginalPassword(currentPassword || undefined);
  }, [isOpen, currentName, currentEmail, currentMobile, currentPassword]);

  if (!isOpen) return null;

  const handleSave = async () => {
    setLoading(true);
    try {
      // Call updateusers which expects { name, email, mobile, password, userid }
      const payload: any = {
        name,
        email,
        mobile,
        // preserve original password if input left blank
        password: password !== '' ? password : (originalPassword ?? ''),
        userid: adminUserId,
      };

      await axiosInstance.put('users/updateusers', payload);
      toast.success('Credentials updated successfully');
      onSaved && onSaved();
      onClose();
    } catch (err: any) {
      console.error('Failed to update credentials', err?.response || err);
      const msg = err?.response?.data?.message || 'Failed to update credentials';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-[1px] bg-black/20">
      <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-md w-full animate-scale-in">
        <div className="flex justify-between items-center border-b pb-3 mb-4">
          <h3 className="text-lg font-bold text-gray-800">Edit Credentials</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600" disabled={loading}>✕</button>
        </div>

        <div className="space-y-3">
          <div>
            <label className="text-sm text-gray-600">Name</label>
            <input value={name} onChange={e => setName(e.target.value)} className="w-full mt-1 border rounded px-3 py-2" />
          </div>
          <div>
            <label className="text-sm text-gray-600">Email</label>
            <input value={email} onChange={e => setEmail(e.target.value)} className="w-full mt-1 border rounded px-3 py-2" />
          </div>
          <div>
            <label className="text-sm text-gray-600">Mobile</label>
            <input value={mobile} onChange={e => setMobile(e.target.value)} className="w-full mt-1 border rounded px-3 py-2" />
          </div>
          <div>
            <label className="text-sm text-gray-600">New Password</label>
            <input value={password} onChange={e => setPassword(e.target.value)} type="password" className="w-full mt-1 border rounded px-3 py-2" />
            <p className="text-xs text-gray-400 mt-1">Leave blank to keep existing password</p>
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button onClick={onClose} disabled={loading} className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-2 px-4 rounded-lg transition">Cancel</button>
          <button onClick={handleSave} disabled={loading} className="bg-[#e52b34] hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition">{loading ? 'Saving...' : 'Save Changes'}</button>
        </div>

        <style>{`@keyframes scaleIn{from{opacity:0;transform:scale(0.95);}to{opacity:1;transform:scale(1);}}.animate-scale-in{animation:scaleIn 0.18s ease-out forwards;}`}</style>
      </div>
    </div>
  );
};

export default AdminCredentialsModal;
