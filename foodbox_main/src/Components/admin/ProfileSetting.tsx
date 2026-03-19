import React, { useEffect, useState } from "react";
import axiosInstance from '../../utils/axiosInstance';
import ConfirmationModal from "../modals/ConfirmationModal";
import AdminCredentialsModal from "../../Components/modals/AdminCredentialsModal";
import { toast } from "react-toastify";

interface SettingItem {
  setting_id: number;
  setting_name: string;
  setting_value: string;
  isactive: number;
  created_on?: string;
  updated_on?: string;
}

interface Props {
  onAddClick: () => void;
  onEditClick: (item: SettingItem) => void;
}

const SettingList: React.FC<Props> = () => {
  const [settings, setSettings] = useState<SettingItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
 
  const [showPopup, setShowPopup] = useState<number | null>(null);
  const [showCredModal, setShowCredModal] = useState(false);
  const [adminData, setAdminData] = useState<{
    userid?: number | string;
    name?: string;
    email?: string;
    mobile?: string;
    password?: string;
  } | null>(null);

  const [openIndex, setOpenIndex] = useState<string | null>(null);
  const [formValues, setFormValues] = useState<{ [key: string]: any }>({});

  useEffect(() => {
    fetchSettings();
    // Fetch admin data on component mount
    const userId = localStorage.getItem('userid');
    if (userId) {
      fetchAdminData(userId);
    }
  }, []);

  const fetchSettings = async () => {
    try {
      setLoading(true);
      const res = await axiosInstance.get("settings/allsettings");
      setSettings(res.data);
    } catch (err) {
      setError("Failed to fetch settings.");
    } finally {
      setLoading(false);
    }
  };

  const fetchAdminData = async (userid: string | number) => {
    try {
      const res = await axiosInstance.get(
        `users/searchuserbyuseridmobile/${userid}`
      );
      if (Array.isArray(res.data) && res.data.length > 0) {
        const u = res.data[0];
        setAdminData({
          userid: u.userid,
          name: u.name,
          email: u.email,
          mobile: u.mobile,
          password: u.password,
        });
      } else if (res.data && res.data.userid) {
        setAdminData({
          userid: res.data.userid,
          name: res.data.name,
          email: res.data.email,
          mobile: res.data.mobile,
          password: res.data.password,
        });
      }
    } catch (err) {
      console.error("Failed to fetch admin data", err);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await axiosInstance.delete(
        `settings/removesetting/${id}`
      );
      fetchSettings();
      setShowPopup(null);
      toast.success("Setting deleted successfully");
    } catch (err) {
      setError("Failed to delete setting.");
      console.error(err);
      toast.error("Failed to delete setting");
    }
  };


  const handleChange = (rowKey: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({
      ...prev,
      [rowKey]: {
        ...prev[rowKey],
        [name]: value,
      },
    }));
  };

  const handleSave = async (id: number, rowKey: string) => {
    try {
      await axiosInstance.put(
        `settings/updatesetting/${id}`,
        formValues[rowKey]
      );
      toast.success("Updated successfully");
      fetchSettings();
      setOpenIndex(null);
    } catch (err) {
      toast.error("Failed to update");
      console.error(err);
    }
  };

  const toggleRow = (index: string) => {
    setOpenIndex(openIndex === index ? null : index);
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



  return (
     <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Settings</h2>

      {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}

      {loading ? (
        <div className="text-center text-gray-500">Loading...</div>
      ) :settings.length === 0 ? (
        <div className="text-center text-gray-400">No settings found.</div>
      ) : (
        settings.map((setting) => {
          // define fields separately with actual admin data
          const fields = [
            { label: "Name", name: "name", type: "text", value: adminData?.name || "" },
            { label: "Email", name: "email", type: "email", value: adminData?.email || "" },
            { label: "Mobile", name: "mobile", type: "text", value: adminData?.mobile || "" },
            { label: "Password", name: "password", type: "password", value: "" },
          ];

          return (
            <div key={setting.setting_id} className="space-y-4 mb-6">
              {fields.map((field) => {
                const rowKey = `${setting.setting_id}-${field.name}`;
                const isOpen = openIndex === rowKey;

                return (
                  <div key={rowKey} className="border rounded-lg shadow-sm bg-white">
                    {/* Header */}
                    <button
                      className="w-full flex justify-between items-center px-6 py-4 bg-gray-50 hover:bg-gray-100"
                      onClick={() => toggleRow(rowKey)}
                    >
                      <span className="font-medium text-gray-900">{field.label}</span>
                      {isOpen ? <ChevronUp /> : <ChevronDown />}
                    </button>

                    {/* Expanded Content */}
                    <div
                      className={`transition-all duration-300 ${
                        isOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0 overflow-hidden"
                      }`}
                    >
                      <div className="p-6 space-y-4 bg-white">
                        <div className="mb-4">
                          <p className="text-sm text-gray-600 mb-2">
                            Current {field.label}: {field.label === 'Password' ? '••••••••' : (field.value || 'Not set')}
                          </p>
                          {/* <p className="text-xs text-gray-500">
                            {field.label === 'Name' && 'Update the admin display name'}
                            {field.label === 'Email' && 'Update the admin email address for notifications'}
                            {field.label === 'Mobile' && 'Update the admin mobile number for contact'}
                            {field.label === 'Password' && 'Update the admin login password'}
                          </p> */}
                        </div>
                        <div className="space-y-2">
                          {field.label === 'Password' ? (
                            <div className="space-y-4">
                              <div>
                                <label className="block text-sm font-medium text-gray-700">
                                  Enter Current Password
                                </label>
                                <input
                                  type="password"
                                  name="currentPassword"
                                  placeholder="Enter current password..."
                                  value={formValues[rowKey]?.currentPassword ?? ''}
                                  onChange={(e) => handleChange(rowKey, e)}
                                  className="block w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-red-500 focus:border-red-500 bg-white text-gray-700"
                                />
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-gray-700">
                                  Enter New Password
                                </label>
                                <input
                                  type="password"
                                  name={field.name}
                                  placeholder="Enter new password..."
                                  value={formValues[rowKey]?.[field.name] ?? ''}
                                  onChange={(e) => handleChange(rowKey, e)}
                                  disabled={!formValues[rowKey]?.currentPassword}
                                  className={`block w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-red-500 focus:border-red-500 ${
                                    !formValues[rowKey]?.currentPassword ? 'bg-gray-100 cursor-not-allowed' : ''
                                  }`}
                                />
                                {!formValues[rowKey]?.currentPassword && (
                                  <p className="text-xs text-gray-100 mt-1">
                                    Enter current password first to enable new password field
                                  </p>
                                )}
                              </div>
                            </div>
                          ) : (
                            <div>
                              <label className="block text-sm font-medium text-gray-700">
                                New {field.label}
                              </label>
                              <input
                                type={field.type}
                                name={field.name}
                                placeholder={`Enter new ${field.label.toLowerCase()}...`}
                                value={formValues[rowKey]?.[field.name] ?? field.value}
                                onChange={(e) => handleChange(rowKey, e)}
                                className="block w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-red-500 focus:border-red-500"
                              />
                            </div>
                          )}
                        </div>
                        <div className="flex justify-between items-center pt-4 border-t">
                          <button
                            onClick={() => {
                              // Reset to original value
                              if (field.label === 'Password') {
                                setFormValues(prev => ({
                                  ...prev,
                                  [rowKey]: { currentPassword: '', [field.name]: '' }
                                }));
                              } else {
                                setFormValues(prev => ({
                                  ...prev,
                                  [rowKey]: { [field.name]: field.value }
                                }));
                              }
                            }}
                            className="text-gray-600 hover:text-gray-800 px-3 py-1 border border-gray-300 rounded-md"
                          >
                            Reset
                          </button>
                          <div className="flex gap-3">
                            <button
                              onClick={() => setShowPopup(setting.setting_id)}
                              className="text-red-600 hover:text-red-800 px-3 py-1 border border-red-300 rounded-md"
                            >
                              Delete
                            </button>
                            <button
                              onClick={() => {
                                if (field.label === 'Password') {
                                  // Validate that current password is entered
                                  if (!formValues[rowKey]?.currentPassword) {
                                    toast.error('Please enter current password first');
                                    return;
                                  }
                                  if (!formValues[rowKey]?.[field.name]) {
                                    toast.error('Please enter new password');
                                    return;
                                  }
                                }
                                handleSave(setting.setting_id, rowKey);
                              }}
                              className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700"
                            >
                              Save Changes
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })
      )}

      <ConfirmationModal
        isOpen={showPopup !== null}
        onClose={() => setShowPopup(null)}
        onConfirm={async () => {
          if (showPopup) await handleDelete(showPopup);
        }}
        title="Confirm Delete"
        message="Are you sure you want to delete this setting?"
      />

      <AdminCredentialsModal
        isOpen={showCredModal}
        onClose={() => setShowCredModal(false)}
        adminUserId={adminData?.userid || localStorage.getItem("userid") || ""}
        currentName={adminData?.name}
        currentEmail={adminData?.email}
        currentMobile={adminData?.mobile}
        onSaved={() => fetchSettings()}
      />
    </div>
  );
};

export default SettingList;
