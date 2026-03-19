import React, { useEffect, useMemo, useRef, useState } from 'react';
import axiosInstance from '../../utils/axiosInstance';
import Breadcrumb from '../../Components/shared/BreadCrumb';
import { useNavigate } from 'react-router-dom';

interface RestaurantData {
  restaurant_id: string;
  restaurant_name?: string;
  isactive?: number;
  logo?: string;
}

const POLL_INTERVAL_MS = 10000;

const RestaurantApproval: React.FC = () => {
  const navigate = useNavigate();
  const restaurantId = useMemo(() => localStorage.getItem('restaurant_id') || '', []);
  const baseUrl = import.meta.env.VITE_API_BASE_URL as string;

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [restaurant, setRestaurant] = useState<RestaurantData | null>(null);
  const [lastCheckedAt, setLastCheckedAt] = useState<Date | null>(null);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const failureCountRef = useRef<number>(0);
  const pollTimerRef = useRef<number | null>(null);

  const fetchRestaurant = async () => {
    setError(null);
    setIsRefreshing(true);
    try {
      //http://localhost:4000/restaurant/restaurant/:id
      const url = new URL(`restaurant/restaurant/${restaurantId}`, baseUrl).toString();
      const res = await axiosInstance.get(url);
      setRestaurant(res.data);
      if (res.data?.isactive === 1) {
        // Stop polling proactively before navigating away
        if (pollTimerRef.current) {
          clearInterval(pollTimerRef.current);
          pollTimerRef.current = null;
        }
        navigate('/restaurant-dashboard', { replace: true });
      }
      // Successful fetch resets failure count
      failureCountRef.current = 0;
    } catch (err: any) {
      if (err?.response?.status === 404) {
        // Profile not created yet; keep showing approval/wait screen
        setRestaurant(null);
      } else {
        setError(err?.response?.data?.message || 'Failed to fetch status');
        failureCountRef.current += 1;
        // After several consecutive failures, stop polling to avoid spamming server
        if (failureCountRef.current >= 3 && pollTimerRef.current) {
          clearInterval(pollTimerRef.current);
          pollTimerRef.current = null;
        }
      }
    } finally {
      setLoading(false);
      setIsRefreshing(false);
      setLastCheckedAt(new Date());
    }
  };

  useEffect(() => {
    if (!restaurantId) {
      setLoading(false);
      return;
    }
    fetchRestaurant();
    pollTimerRef.current = window.setInterval(fetchRestaurant, POLL_INTERVAL_MS);
    return () => {
      if (pollTimerRef.current) {
        clearInterval(pollTimerRef.current);
        pollTimerRef.current = null;
      }
    };
  }, [restaurantId]);

  return (
    <>
      <Breadcrumb title="Restaurant Approval" paths={[{ name: 'Home', url: '/' }, { name: 'Approval' }]} />
      <section className="bg-gray-100 py-12 min-h-screen">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-12 w-12 rounded-xl bg-[#e52b34] text-white flex items-center justify-center">
                <i className="fas fa-shield-alt" aria-hidden="true"></i>
              </div>
              <h1 className="text-2xl md:text-3xl font-semibold text-gray-800">Account under review</h1>
            </div>

            {loading ? (
              <div className="flex items-center gap-3 text-gray-600" role="status" aria-live="polite">
                <svg className="animate-spin h-5 w-5 text-[#e52b34]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
                </svg>
                <span>Checking approval status…</span>
              </div>
            ) : (
              <>
                {!restaurantId ? (
                  <div className="text-red-700 bg-red-50 border border-red-200 p-4 rounded-lg">
                    <p className="font-medium">No restaurant ID found.</p>
                    <p className="text-sm mt-1">Please log in and create your restaurant profile to proceed.</p>
                    <div className="mt-4">
                      <button
                        onClick={() => navigate('/login')}
                        className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-[#e52b34] text-white hover:bg-red-700 transition"
                      >
                        Go to login
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="text-gray-700 leading-7">
                    Thank you for registering your restaurant on Foodbox. Our team is currently reviewing your
                    submission to make sure it meets our quality and safety standards. This usually takes a short while.
                  </p>
                )}

                <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-gray-50 rounded-xl p-5">
                    <div className="text-gray-400 mb-1 text-sm">Restaurant ID</div>
                    <div className="font-semibold text-gray-900 break-all">{restaurantId || '-'}</div>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-5">
                    <div className="text-gray-400 mb-1 text-sm">Profile</div>
                    <div className="font-semibold text-gray-900">{restaurant?.restaurant_name || 'Not created yet'}</div>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-5">
                    <div className="text-gray-400 mb-1 text-sm">Status</div>
                    {error ? (
                      <div className="inline-flex items-center gap-2 font-semibold text-red-700">
                        <span className="h-2.5 w-2.5 rounded-full bg-red-500"></span>
                        Error checking status
                      </div>
                    ) : !restaurant ? (
                      <div className="inline-flex items-center gap-2 font-semibold text-gray-700">
                        <span className="h-2.5 w-2.5 rounded-full bg-gray-400 animate-pulse"></span>
                        Profile not created
                      </div>
                    ) : (
                      <div className="inline-flex items-center gap-2 font-semibold text-amber-700">
                        <span className="h-2.5 w-2.5 rounded-full bg-amber-500 animate-pulse"></span>
                        Pending review
                      </div>
                    )}
                  </div>
                </div>

                {error && (
                  <div className="mt-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                    {error}
                  </div>
                )}

                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={fetchRestaurant}
                    className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-[#e52b34] text-white hover:bg-red-700 transition disabled:opacity-60"
                    disabled={isRefreshing}
                    aria-busy={isRefreshing}
                  >
                    <i className="fas fa-sync-alt mr-2" aria-hidden="true"></i>
                    {isRefreshing ? 'Refreshing…' : 'Refresh status'}
                  </button>
                  {(!restaurant || !restaurant?.restaurant_name) && (
                    <button
                      onClick={() => navigate('/restaurant-profile')}
                      className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-gray-100 text-gray-800 hover:bg-gray-200 transition"
                    >
                      <i className="fas fa-user-edit mr-2" aria-hidden="true"></i>
                      Complete restaurant profile
                    </button>
                  )}
                </div>

                <div className="mt-10 p-5 rounded-xl bg-blue-50 border border-blue-100">
                  <div className="flex items-start gap-3">
                    <i className="fas fa-info-circle text-blue-600 mt-1" aria-hidden="true"></i>
                    <div className="text-sm text-blue-900">
                      <p>
                        You will be notified by email once your account is approved. When approved, you will be
                        automatically redirected to your dashboard from this page.
                      </p>
                      {lastCheckedAt && (
                        <p className="mt-2 text-blue-800">Last checked: {lastCheckedAt.toLocaleTimeString()}</p>
                      )}
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default RestaurantApproval;



