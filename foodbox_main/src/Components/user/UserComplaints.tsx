import React, { useEffect, useState } from "react";
import axiosInstance from '../../utils/axiosInstance';


interface Complaint {
  cid: number;
  order_id?: string;
  subject?: string;
  message: string;
  status: string;
  created_on?: string;
}

interface UserComplaintsProps {
  onAdd: () => void;
  onEdit: (complaint: Complaint) => void;
}
 
const UserComplaints: React.FC<UserComplaintsProps> = ({ onAdd, onEdit }) => {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  
  const userId = localStorage.getItem("userid") || "";
  const baseUrl = import.meta.env.VITE_API_BASE_URL.replace(/\/$/, "");

  const fetchComplaints = async () => {
  try {
    setLoading(true);

    const response = await axiosInstance.get(
      `complaints/user/${userId}`
    );

    setComplaints(response.data || []);
  } catch (err) {
    console.error("Error fetching complaints:", err);
    setError("Failed to load your complaints");
  } finally {
    setLoading(false);
  }
};


  useEffect(() => {
    fetchComplaints();
  }, []);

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

  const filteredComplaints = complaints.filter((complaint) =>
    complaint.subject?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    complaint.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
    complaint.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">My Complaints</h2>
        <button
          onClick={onAdd}
          className="bg-[#e52b34] text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-red-700 transition duration-200 ease-in-out"
        >
          + New Complaint
        </button>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {/* Search */}
      <div className="mb-4 flex items-center gap-3">
        <input
          type="text"
          placeholder="Search complaints..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border border-gray-300 p-3 rounded-md w-full max-w-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <span className="text-sm text-gray-500">
          Showing {filteredComplaints.length} of {complaints.length} complaints
        </span>
      </div>

      {/* Table */}
      <div className="flex-1 flex flex-col min-h-[500px]">
        <div className="overflow-x-auto flex-1">
          <table className="min-w-full bg-white border border-gray-200 rounded-lg">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">CID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Subject</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Message</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Created On</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {loading ? (
                <tr>
                  <td colSpan={6} className="text-center py-6 text-gray-500">
                    <span className="animate-spin inline-block h-6 w-6 border-4 border-t-transparent border-[#e52b34] rounded-full"></span>{' '}
                    Loading complaints...
                  </td>
                </tr>
              ) : filteredComplaints.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-6 text-gray-400">
                    No complaints found.
                  </td>
                </tr>
              ) : (
                filteredComplaints.map((complaint) => (
                  <tr key={complaint.cid} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{complaint.cid}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{complaint.subject || "N/A"}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{complaint.message}</td>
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
                            const d = new Date(complaint.created_on!);
                            const day = String(d.getDate()).padStart(2, '0');
                            const month = String(d.getMonth() + 1).padStart(2, '0');
                            const year = d.getFullYear();
                            return `${day}/${month}/${year}`;
                          })()
                        : "N/A"}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => onEdit(complaint)}
                        className="text-blue-600 hover:text-blue-900 transition duration-200"
                      >
                        Edit
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default UserComplaints;
