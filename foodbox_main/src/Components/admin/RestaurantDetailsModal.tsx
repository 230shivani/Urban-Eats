import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import ToggleSwitch from "./ToggleSwitch";
import axiosInstance from "../../utils/axiosInstance";

interface RestaurantDetails {
  restaurant_id: string;
  restaurant_name: string;
  city_id: string;
  contact_number: string;
  email: string;
  cuisine_type: string;
  opening_days: string;
  opening_time: string;
  closing_time: string;
  website?: string;
  restaurant_type: string;
  description?: string;
  logo?: string;
  pancard?: string;
  fssai_licence?: string;
  isactive: number;
  doc_verification_status: number;
}

interface User {
  userid: string;
  isactive: number;
}

interface RestaurantDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  restaurantId: string | number | null | undefined;
}

enum DocVerify {
  UnVerified = "Verify Documents",
  Verified = "Documents Verified",
}

enum DocVerifyStatClass {
  UnVerified = "px-3 py-2 bg-gray-500 text-white rounded-lg",
  Verified = "px-3 py-2 bg-green-500 text-white rounded-lg",
}

enum DocVerifyStat {
  UnVerified = 0,
  Verified = 1,
}

const RestaurantDetailsModal: React.FC<RestaurantDetailsModalProps> = ({
  isOpen,
  onClose,
  restaurantId,
}) => {
  if (!isOpen || !restaurantId) return null;

  const [restaurantDetails, setRestaurantDetails] =
    useState<RestaurantDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [docModalOpen, setDocModalOpen] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState<string | null>(null);
  const [docVerifyBtnStat, setDocVerifyBtnStat] = useState(false);
  const [verificationStat, setVerificationStat] =
    useState<DocVerifyStat>(DocVerifyStat.UnVerified);
  const [docVerificationLabel, setDocVerificationLabel] =
    useState<DocVerify>(DocVerify.UnVerified);
  const [verificationCls, setVerificationCls] = useState<DocVerifyStatClass>(
    DocVerifyStatClass.UnVerified
  );
  const [loginToggleLoading, setLoginToggleLoading] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [loginToggleBtnEnabled, setLoginToggleBtnEnabled] = useState(false); // new state

  const token = localStorage.getItem("token");
  const baseURL = import.meta.env.VITE_API_BASE_URL;

  const fetchUserDetails = async (userId: string) => {
    try {
      const res = await axiosInstance.get(`users/${userId}`);
      const userData = res.data;
      setUser(userData);

      // Ensure toggle reflects the current state in DB
      setLoginToggleBtnEnabled(userData.isactive === 1);
    } catch (err) {
      console.error("Failed to load user details", err);
    }
  };

  const fetchDetails = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await axiosInstance.get(`restaurant/restaurant/${restaurantId}`);
      setRestaurantDetails(res.data);
      if (res.data.userid) {
        fetchUserDetails(res.data.userid);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to load restaurant details.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDetails();
  }, [restaurantId]);

  useEffect(() => {
    if (
      restaurantDetails?.doc_verification_status === DocVerifyStat.UnVerified
    ) {
      changeToUnVerifiedStat();
    } else {
      changeToVerifiedStat();
    }
  }, [restaurantDetails]);

  const openDocModal = (endpoint: string) => {
    setSelectedDoc(baseURL + endpoint);
    setDocModalOpen(true);
  };

  const closeDocModal = () => {
    setSelectedDoc(null);
    setDocModalOpen(false);
  };

  async function verifyDocuments(resId: string) {
    try {
      const newStatus = verificationStat === DocVerifyStat.Verified ? 0 : 1;
      const res = await axiosInstance.put(`restaurant/${resId}/verify`, {
        value: newStatus,
      });

      if (res.status === 200) {
        setRestaurantDetails((prev) =>
          prev ? { ...prev, doc_verification_status: newStatus } : prev
        );

        if (newStatus === 1) {
          changeToVerifiedStat();
          toast.success("Documents verified successfully");
        } else {
          changeToUnVerifiedStat();
          toast.info("Documents marked as unverified");
        }
      }
    } catch (err) {
      toast.error(`Error updating verification: ${err}`);
    }
  }

  const handleLoginToggle = async (userId: string) => {
    try {
      setLoginToggleLoading(true);

      if (loginToggleBtnEnabled) {
        // currently enabled → block user
        await axiosInstance.put(`users/deactivateuser/${userId}`);
        setLoginToggleBtnEnabled(false);
        toast.info("Restaurant user blocked (login disabled)");
      } else {
        // currently blocked → unblock user
        await axiosInstance.put(`users/activateuser/${userId}`);
        setLoginToggleBtnEnabled(true);
        toast.success("Restaurant user unblocked (login enabled)");
      }
    } catch (err) {
      toast.error("Failed to update login status.");
    } finally {
      setLoginToggleLoading(false);
    }
  };

  function changeToVerifiedStat() {
    setDocVerifyBtnStat(true);
    setVerificationStat(DocVerifyStat.Verified);
    setDocVerificationLabel(DocVerify.Verified);
    setVerificationCls(DocVerifyStatClass.Verified);
  }

  function changeToUnVerifiedStat() {
    setDocVerifyBtnStat(false);
    setVerificationStat(DocVerifyStat.UnVerified);
    setDocVerificationLabel(DocVerify.UnVerified);
    setVerificationCls(DocVerifyStatClass.UnVerified);
  }

  if (loading) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center backdrop-blur-md bg-black/50">
        <i className="fas fa-spinner fa-spin text-4xl text-green-700 mb-4"></i>
        <p className="text-xl text-green-800">Loading restaurant details...</p>
      </div>
    );
  }

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-md bg-black/50">
        <div className="bg-white rounded-2xl shadow-lg w-full max-w-2xl p-6 relative">
          <button
            className="absolute top-3 right-3 text-gray-600 hover:text-red-500 text-xl"
            onClick={onClose}
          >
            ✕
          </button>

          {error ? (
            <p className="text-red-600 text-center">{error}</p>
          ) : restaurantDetails ? (
            <div className="space-y-4">
              {/* Header */}
              <div className="flex items-center space-x-4">
                <img
                  src={baseURL + restaurantDetails.logo}
                  alt="Logo"
                  className="w-16 h-16 rounded-full border object-cover"
                />
                <div>
                  <h2 className="text-xl font-bold">
                    {restaurantDetails.restaurant_name}
                  </h2>
                  <p className="text-sm text-gray-600">
                    {restaurantDetails.restaurant_type}
                  </p>
                  <p className="text-xs text-gray-500">
                    {restaurantDetails.cuisine_type}
                  </p>
                </div>
              </div>

              {/* Info */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <p>
                  <span className="font-semibold">Contact:</span>{" "}
                  <a
                    href={`tel:${restaurantDetails.contact_number}`}
                    className="text-green-600 hover:underline"
                  >
                    {restaurantDetails.contact_number}
                  </a>
                </p>
                <p>
                  <span className="font-semibold">Email:</span>{" "}
                  <a
                    href={`mailto:${restaurantDetails.email}`}
                    className="text-green-600 hover:underline"
                  >
                    {restaurantDetails.email}
                  </a>
                </p>
                <p>
                  <span className="font-semibold">Website:</span>{" "}
                  {restaurantDetails.website ? (
                    <a
                      href={restaurantDetails.website}
                      target="_blank"
                      className="text-blue-600 hover:underline"
                    >
                      {restaurantDetails.website}
                    </a>
                  ) : (
                    "N/A"
                  )}
                </p>
              </div>

              {/* Timings */}
              <div className="text-sm">
                <p>
                  <span className="font-semibold">Opening Days:</span>{" "}
                  {restaurantDetails.opening_days}
                </p>
                <p>
                  <span className="font-semibold">Timings:</span>{" "}
                  {restaurantDetails.opening_time} -{" "}
                  {restaurantDetails.closing_time}
                </p>
              </div>

              {/* Description */}
              {restaurantDetails.description && (
                <p className="text-sm text-gray-700">
                  {restaurantDetails.description}
                </p>
              )}

              {/* Documents */}
              <div>
                <h3 className="font-semibold mb-2">Documents</h3>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() =>
                      openDocModal(`restaurant/${restaurantDetails.restaurant_id}/pan`)
                    }
                    className="px-3 py-2 bg-blue-500 text-white rounded-lg"
                  >
                    View PAN
                  </button>
                  <button
                    onClick={() =>
                      openDocModal(`restaurant/${restaurantDetails.restaurant_id}/fssai`)
                    }
                    className="px-3 py-2 bg-blue-500 text-white rounded-lg"
                  >
                    View FSSAI Licence
                  </button>

                  {/* ✅ Only verification toggle */}
                  <ToggleSwitch
                    checked={restaurantDetails.doc_verification_status === 1}
                    disabled={loading}
                    onChange={() =>
                      verifyDocuments(restaurantDetails.restaurant_id)
                    }
                    tooltipActive="Click to mark Unverified"
                    tooltipInactive="Click to mark Verified"
                  />
                  <ToggleSwitch
                    checked={loginToggleBtnEnabled}
                    disabled={loginToggleLoading || !user}
                    onChange={() => user && handleLoginToggle(user.userid)}
                    tooltipActive="Click to disable login"
                    tooltipInactive="Click to enable login"
                  />
                </div>
              </div>
            </div>
          ) : (
            <p>No details available.</p>
          )}
        </div>
      </div>

      {/* Document Preview */}
      {docModalOpen && selectedDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
          <div className="bg-white rounded-xl p-4 max-w-3xl w-full relative">
            <button
              className="absolute top-2 right-2 text-gray-700 hover:text-red-500 text-xl"
              onClick={closeDocModal}
            >
              ✕
            </button>
            <img
              src={selectedDoc}
              alt="Document Preview"
              className="max-h-[80vh] mx-auto object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
};

export default RestaurantDetailsModal;
