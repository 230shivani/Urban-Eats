import React, { useEffect, useState } from "react";
import axiosInstance from '../../utils/axiosInstance';
import { toast } from 'react-toastify';
import ConfirmationModal from '../modals/ConfirmationModal';

interface Complaint {
  cid: number;
  user_id: string;
  order_id?: string;
  email: string;
  subject?: string;
  message: string;
  status: string;
  mobile: string;
  name?: string;
  created_on?: string;
  updated_on?: string;
  isactive?: number;
}

interface ComplaintsListProps {
  onAddClick: () => void;
  onEditClick?: (complaint: Complaint) => void;
  onLoadingChange?: (loading: boolean) => void;
}

const ComplaintsList: React.FC<ComplaintsListProps> = ({ 
  onAddClick, 
  onEditClick, 
  onLoadingChange 
}) => {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalComplaints, setTotalComplaints] = useState(0);
  const [showDeletePopup, setShowDeletePopup] = useState<number | null>(null);

  const complaintsPerPage = 10;
  // const baseUrl = import.meta.env.VITE_API_BASE_URL.replace(/\/$/, '');

  const fetchComplaints = async (page = 1) => {
    try {
      setLoading(true);
      // Notify parent component about loading state
      onLoadingChange?.(true);
      
      const response = await axiosInstance.get(`complaints/getcomplaints`, {
        params: { page, limit: complaintsPerPage }
      });
      
      // Handle different response structures
      if (response.data.complaints) {
        setComplaints(response.data.complaints || []);
        setTotalComplaints(response.data.pagination?.totalComplaints || response.data.complaints.length);
        setTotalPages(response.data.pagination?.totalPages || 1);
      } else {
        // If response is directly an array (current structure)
        const complaintsData = Array.isArray(response.data) ? response.data : [];
        setComplaints(complaintsData);
        setTotalComplaints(complaintsData.length);
        setTotalPages(Math.ceil(complaintsData.length / complaintsPerPage));
      }
    } catch (err) {
      setError('Failed to fetch complaints');
      console.error('Error fetching complaints:', err);
    } finally {
      setLoading(false);
      // Notify parent component that loading is complete
      onLoadingChange?.(false);
    }
  };

  useEffect(() => {
    fetchComplaints(currentPage);
  }, [currentPage]);

  const handleDelete = async () => {
    if (showDeletePopup === null) return;

    try {
      await axiosInstance.put(`complaints/deletecomplaint/${showDeletePopup}`);
      fetchComplaints(currentPage);
      toast.success('Complaint deleted successfully');
    } catch (err: any) {
      setError('Failed to delete complaint');
      toast.error('Failed to delete complaint');
      console.error('Error deleting complaint:', err);
    } finally {
      setShowDeletePopup(null);
    }
  };

  const handleUpdateStatus = async (cid: number, status: string) => {
    try {
      await axiosInstance.put(`complaints/updatecomplaint/${cid}`, {
        status,
      });
      toast.success(`Complaint status updated to ${status}`);
      
      // Update local state instead of refetching
      setComplaints(prevComplaints =>
        prevComplaints.map(complaint =>
          complaint.cid === cid ? { ...complaint, status } : complaint
        )
      );
    } catch (err: any) {
      console.error("Error updating complaint status:", err);
      setError("Failed to update complaint status");
      toast.error("Failed to update complaint status");
    }
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "resolved":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "in-progress":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const filteredComplaints = complaints.filter(complaint =>
    complaint.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    complaint.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    complaint.mobile.includes(searchTerm) ||
    complaint.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
    complaint.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Manage Complaints</h2>
        <div className="flex gap-3">
          <button
            onClick={onAddClick}
            className="bg-[#e52b34] text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-red-700 transition duration-200 ease-in-out"
          >
            + Create New Complaint
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <div className="mb-4 flex items-center gap-3">
        <input
          type="text"
          placeholder="Search complaints..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border border-gray-300 p-3 rounded-md w-full max-w-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
       <span className="text-sm text-gray-500">
  Showing {filteredComplaints.length} of {totalComplaints} complaints
</span>

      </div>

      {/* Fixed height container to prevent expansion effect */}
      <div className="flex-1 flex flex-col min-h-[600px]">
        <div className="overflow-x-auto flex-1">
          <table className="min-w-full bg-white border border-gray-200 rounded-lg">
            <thead className="bg-gray-50">
  <tr>
    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
      CID
    </th>
    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
      Name
    </th>
    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
      Email
    </th>
    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
      Mobile
    </th>
    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
      Message
    </th>
    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
      Status
    </th>
    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
      Created On
    </th>
    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
      Actions
    </th>
  </tr>
</thead>

            <tbody className="bg-white divide-y divide-gray-200">

              {loading ? (
  <tr>
    <td colSpan={8} className="text-center py-6 text-gray-500">
      <span className="animate-spin inline-block h-6 w-6 border-4 border-t-transparent border-[#e52b34] rounded-full"></span>{' '}
      Loading complaints...
    </td>
  </tr>
) : filteredComplaints.length === 0 ? (
<tr>
  <td colSpan={8} className="text-center py-6 text-gray-400">
    No complaints found.
  </td>
</tr>

              ) : (
                <>
                  {filteredComplaints.map((complaint) => (
  <tr
    key={complaint.cid}
    className="hover:bg-gray-50"
  >
    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
      {complaint.cid}
    </td>
    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900" title={complaint.name || "N/A"}>
      {complaint.name || "N/A"}
    </td>
    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500" title={complaint.email}>
      {complaint.email}
    </td>
    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
      {complaint.mobile}
    </td>
    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500" title={complaint.message}>
      {complaint.message}
    </td>
    <td className="px-6 py-4 whitespace-nowrap">
      <span
        className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusBadgeColor(
          complaint.status
        )}`}
      >
        {complaint.status}
      </span>
    </td>
    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
      {complaint.created_on
        ? (() => {
            const d = new Date(complaint.created_on);
            const day = String(d.getDate()).padStart(2, '0');
            const month = String(d.getMonth() + 1).padStart(2, '0');
            const year = d.getFullYear();
            return `${day}/${month}/${year}`;
          })()
        : "N/A"}
    </td>
    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
      <div className="flex gap-x-4 items-center">
        {/* EDIT — just like UserList */}
        <button
          onClick={() => onEditClick && onEditClick(complaint)}
          className="text-blue-600 hover:text-blue-900 transition duration-200"
          title="Edit Complaint"
        >
          Edit
        </button>

        {/* (optional) RESOLVE — rakho agar chahiye */}
        <select
        value={complaint.status}
        onChange={(e) => handleUpdateStatus(complaint.cid, e.target.value)}
        className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
        <option value="Pending">Pending</option>
        <option value="In-Progress">In-Progress</option>
        <option value="Resolved">Resolved</option>
        </select>


        {/* DELETE — same vibe as UserList */}
        <button
          onClick={() => setShowDeletePopup(complaint.cid)}
          className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded"
          title="Delete Complaint"
        >
          Delete
        </button>
      </div>
    </td>
  </tr>
))}
                </>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination - Fixed at bottom */}
        {totalPages > 1 && (
          <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-200 bg-white">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className={`px-4 py-2 rounded-md transition-colors duration-150 ${
                currentPage === 1 
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                  : 'bg-gray-300 hover:bg-gray-400 text-gray-700'
              }`}
            >
              Previous
            </button>

            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-700">
                Page {currentPage} of {totalPages}
              </span>
              <span className="text-xs text-gray-500">
                ({filteredComplaints.length} items)
              </span>
            </div>

            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className={`px-4 py-2 rounded-md transition-colors duration-150 ${
                currentPage === totalPages 
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                  : 'bg-gray-300 hover:bg-gray-400 text-gray-700'
              }`}
            >
              Next
            </button>
          </div>
        )}
      </div>

      <ConfirmationModal
        isOpen={showDeletePopup !== null}
        onClose={() => setShowDeletePopup(null)}
        onConfirm={handleDelete}
        title="Confirm Delete"
        message="Are you sure you want to delete this complaint?"
      />
    </div>
  );
};

export default ComplaintsList;