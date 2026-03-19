import axiosInstance from '../../utils/axiosInstance';
import React, { useEffect, useState } from "react";
import { blogItem } from "../../utils";

interface BlogDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  blogId: string | number | null | undefined;
}

const BlogDetailsModal: React.FC<BlogDetailsModalProps> = ({
  onClose,
  blogId,
}) => {
  const [blogtDetails, setBlogDetails] = useState<blogItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");
  const baseURL = import.meta.env.VITE_API_BASE_URL;

  const fetchDetails = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await axiosInstance.get(`blogs/blog/${blogId}`);
      setBlogDetails(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load restaurant details.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDetails();
  }, [blogId]);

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
          ) : blogtDetails ? (
            <div className="space-y-4">
              {/* Header */}
              <div className="flex items-center space-x-4">
                <img
                  src={baseURL + blogtDetails.blog_img}
                  alt="Logo"
                  className="w-16 h-16 rounded-full border object-cover"
                />
                <div>
                  <h2 className="text-xl font-bold">{blogtDetails.title}</h2>
                  <p className="text-xs text-gray-500">
                    <b>Author: </b>
                    {blogtDetails.author}
                  </p>
                  <p className="text-xs text-gray-500">
                    <b>Category: </b>
                    {blogtDetails.category_name}
                  </p>
                  <p className="text-xs text-gray-500">
                    <b>Tags: </b>
                    {blogtDetails.tags}
                  </p>
                  <p className="text-xs text-gray-500">
                    <b>Restaurant ID: </b>
                    {blogtDetails.restaurant_id}
                  </p>
                </div>
              </div>

              {/* Description */}
              {blogtDetails.blogtext && (
                <p className="text-sm text-gray-700">
                  <b>Content: </b>
                  {blogtDetails.blogtext}
                </p>
              )}
            </div>
          ) : (
            <p>No details available.</p>
          )}
        </div>
      </div>
    </>
  );
};

export default BlogDetailsModal;
