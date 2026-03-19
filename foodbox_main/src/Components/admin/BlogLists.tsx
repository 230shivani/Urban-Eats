import React, { useEffect, useState } from "react";
import { blogItem } from "../../utils";
import ConfirmationModal from "../modals/ConfirmationModal";
import ToggleSwitch from "./ToggleSwitch";
import { toast } from "react-toastify";
import BlogDetailsModal from "../modals/BlogDetailsModal";
import axiosInstance from "../../utils/axiosInstance";

interface BlogListsProps {
  onAddClick: () => void;
  onEditClick: (item: blogItem) => void;
}

const BlogLists: React.FC<BlogListsProps> = ({ onAddClick, onEditClick }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showPopup, setShowPopup] = useState<number | null>(null);

  const [items, setItems] = useState<blogItem[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalBlogs, setTotalBlogs] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");

  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  const [selectedBlog, setselectedBlog] = useState<blogItem | null>(null);

  const blogsPerpage = 10;

  const fetchList = async (page = 1) => {
    setLoading(true);
    setError("");

    try {
      const response = await axiosInstance.get("blogs/allblogs", {
        params: { page, limit: blogsPerpage, search: searchTerm },
      });
      setItems(response.data.blogs);
      setTotalBlogs(response.data.pagination?.totalBlogs || 0);
      setTotalPages(response.data.pagination?.totalPages || 1);
    } catch (err) {
      console.error(err);
      setError("Failed to load blogs.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchList(currentPage);
  }, [currentPage, searchTerm]);

  const handleDeactivate = async (blogid: number) => {
    try {
      setError("");
      await axiosInstance.put(`blogs/deactivate/${blogid}`);
      setItems((prev) =>
        prev.map((item) => {
          if (item.blogid === blogid) return { ...item, isactive: 2 };
          return item;
        })
      );
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to deactivate blog");
    }
  };

  const handleActivate = async (blogid: number) => {
    try {
      setError("");
      await axiosInstance.put(`blogs/activate/${blogid}`);
      setItems((prev) =>
        prev.map((item) => {
          if (item.blogid === blogid) return { ...item, isactive: 1 };
          return item;
        })
      );
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to activate blog");
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this Blog?")) return;
    try {
      await axiosInstance.delete(`blogs/blog/${id}`);
      setItems((prev) => prev.filter((r) => r.blogid !== id));
      setShowPopup(null);
      toast.success("Blog deleted successfully");
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete Blog");
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Blogs List</h2>
        <div className="flex gap-3">
          <button
            onClick={() => onAddClick()}
            className="bg-[#e52b34] text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-red-700 transition duration-200 ease-in-out"
          >
            + Add Blog
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg">
          {error}
        </div>
      )}

      <div className="mb-4 flex items-center gap-3">
        <input
          type="text"
          placeholder="Search By Title or Author or Category"
          value={searchTerm}
          onChange={(e) => {
            setCurrentPage(1);
            setSearchTerm(e.target.value);
          }}
          className="border border-gray-300 p-3 rounded-md w-full max-w-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <span className="text-sm text-gray-500">
          Showing {items.length} of {totalBlogs} Blogs
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm text-left border rounded-xl">
          <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
            <tr>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Author</th>
              <th className="px-4 py-3">Category Name</th>
              <th className="px-4 py-3">Tags</th>
              <th className="px-4 py-3">Created</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} className="text-center py-6 text-gray-500">
                  <span className="animate-spin inline-block h-6 w-6 border-4 border-t-transparent border-[#e52b34] rounded-full" />{" "}
                  Loading...
                </td>
              </tr>
            ) : items.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center py-8 text-gray-400">
                  No Blogs found.
                </td>
              </tr>
            ) : (
              items.map((blog) => (
                <tr key={blog.blogid} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-3 flex items-center gap-3">
                    <img
                      src={`${import.meta.env.VITE_API_BASE_URL}${blog.blog_img}`}
                      alt={""}
                      className="w-10 h-10 rounded object-cover"
                    />
                    {blog.title}
                  </td>
                  <td className="px-4 py-3 text-green-600">{blog.author}</td>
                  <td className="px-4 py-3">{blog.category_name}</td>
                  <td className="px-4 py-3">{blog.tags}</td>
                  <td className="px-4 py-3">{blog.created_on.split("T")[0]}</td>
                  <td className="px-4 py-3">
                    <ToggleSwitch
                      checked={blog.isactive === 1}
                      disabled={loading}
                      onChange={() => {
                        if (blog.isactive === 1) handleDeactivate(blog.blogid);
                        else handleActivate(blog.blogid);
                      }}
                      tooltipActive="Click to inactive"
                      tooltipInactive="Click to active"
                    />
                  </td>
                  <td className="px-4 py-3 flex items-center gap-2 justify-center">
                    <button
                      onClick={() => {
                        setselectedBlog(blog);
                        setDetailsModalOpen(true);
                      }}
                      className="text-green-600 hover:underline"
                    >
                      View
                    </button>
                    <button
                      onClick={() => onEditClick(blog)}
                      className="text-blue-600 hover:underline"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => setShowPopup(blog.blogid)}
                      className="text-red-600 hover:underline text-sm"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-between items-center mt-4">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className={`px-4 py-2 rounded-md ${
              currentPage === 1
                ? "bg-gray-200 cursor-not-allowed"
                : "bg-gray-300 hover:bg-gray-400"
            }`}
          >
            Previous
          </button>

          <span className="text-sm text-gray-700">
            Page {currentPage} of {totalPages}
          </span>

          <button
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages}
            className={`px-4 py-2 rounded-md ${
              currentPage === totalPages
                ? "bg-gray-200 cursor-not-allowed"
                : "bg-gray-300 hover:bg-gray-400"
            }`}
          >
            Next
          </button>
        </div>
      )}

      <ConfirmationModal
        isOpen={showPopup !== null}
        onClose={() => setShowPopup(null)}
        onConfirm={async () => {
          if (showPopup) {
            await handleDelete(showPopup);
          }
        }}
        title="Confirm Delete"
        message="Are you sure you want to delete this Blog?"
      />

      {/* attach modal */}
      {detailsModalOpen && selectedBlog && (
        <BlogDetailsModal
          isOpen={detailsModalOpen}
          onClose={() => setDetailsModalOpen(false)}
          blogId={selectedBlog?.blogid}
        />
      )}
    </div>
  );
};

export default BlogLists;
