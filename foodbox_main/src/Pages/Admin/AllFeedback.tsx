import React, { useEffect, useState } from "react";
import axiosInstance from '../../utils/axiosInstance';
import Breadcrumb from "../../Components/shared/BreadCrumb";
import AdminDashboardNavigation from "../../Components/admin/AdminDashboardNavigation";
import { FaStar } from "react-icons/fa";
import ComponentError from "../Common/ComponentError";

interface Feedback {
  name: string;
  email: string;
  mobile: string;
  rating: number;
  message: string;
}

const AllFeedback: React.FC = () => {
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const fetchFeedbacks = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");
      const { data } = await axiosInstance.get<Feedback[]>(
        "feedback/getfeedbacks",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setFeedbacks(data);
    } catch (err: any) {
      console.error("Error fetching feedbacks:", err);
      setError("Failed to fetch feedbacks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const renderStars = (rating: number) => (
    <div className="flex items-center gap-1">
      {[...Array(5)].map((_, i) => (
        <FaStar
          key={i}
          className={i < rating ? "text-yellow-500" : "text-gray-400"}
        />
      ))}
      <span
        className={`ml-2 text-xs font-semibold px-2 py-0.5 rounded-full
          ${
            rating >= 4
              ? "bg-green-100 text-green-800"
              : rating >= 2
              ? "bg-yellow-100 text-yellow-800"
              : "bg-red-100 text-red-800"
          }`}
      >
        {rating}
      </span>
    </div>
  );

  // Filter feedbacks based on search term
  const filteredFeedbacks = feedbacks.filter((fb) =>
    fb.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    fb.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    fb.mobile.includes(searchTerm) ||
    fb.message.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <Breadcrumb
        title="All Feedback"
        paths={[{ name: "Home", url: "/" }, { name: "All Feedback" }]}
      />

      <section className="bg-gray-100 py-12 min-h-screen">
        <div className="mx-auto px-4 xl:px-12 max-w-[1600px]">
          <div className="flex flex-col lg:flex-row gap-8">
            <AdminDashboardNavigation />
            <main className="w-full lg:w-3/4 bg-white rounded-2xl shadow-lg p-6">
              
              {/* Header with red Create Feedback button */}
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Manage Feedback</h2>
                <button
                  onClick={() => alert("Can't create feedback here")}
                  className="bg-[#e52b34] text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-red-700 transition duration-200 ease-in-out"
                >
                  + Create New Feedback
                </button>
              </div>

              <div className="mb-4">
                <input
                  type="text"
                  placeholder="Search feedback..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="border border-gray-300 p-3 rounded-md w-full max-w-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Error Message - only show if there's an actual error */}
              {error && (
                <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg">
                  {error}
                </div>
              )}

              {/* No Feedbacks Message - only show if no error and no feedbacks available */}
              {!error && !loading && filteredFeedbacks.length === 0 && (
                <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg">
                  {searchTerm ? "No feedbacks match your search." : "No feedbacks available."}
                </div>
              )}

              <div className="overflow-x-auto">
                <table className="w-full border border-gray-200 rounded-lg">
                  <thead className="bg-gray-50">
                    <tr>
                      {["Name", "Email", "Mobile", "Rating", "Message"].map(
                        (header) => (
                          <th
                            key={header}
                            className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                          >
                            {header}
                          </th>
                        )
                      )}
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {loading ? (
                      <tr>
                        <td colSpan={5} className="text-center py-6 text-gray-500">
                          <span className="animate-spin inline-block h-6 w-6 border-4 border-t-transparent border-[#e52b34] rounded-full"></span>{' '}
                          Loading feedbacks...
                        </td>
                      </tr>
                    ) : (
                      filteredFeedbacks.map((fb, index) => (
                        <tr
                          key={`${fb.email}-${index}`}
                          className="hover:bg-gray-50"
                        >
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-700">
                            {fb.name}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                            {fb.email}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600">
                            {fb.mobile}
                          </td>
                          <td className="px-6 py-4">{renderStars(fb.rating)}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800 italic">
                            {fb.message}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </main>
          </div>
        </div>
      </section>
    </>
  );
};

export default AllFeedback;