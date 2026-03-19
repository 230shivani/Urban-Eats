import React, { useEffect, useState } from "react";
import axiosInstance from '../../utils/axiosInstance';
import { useNavigate } from "react-router-dom";
import ComponentError from "../../Pages/Common/ComponentError";

interface Order {
  order_id: string;
  order_date: string;
  order_time: string;
  order_status: string;
  name: string;
  payableAmount: number;
  coupondiscount: number;
  paymentstatus: string;
}

const MyOrdersList: React.FC = () => {
  const [allOrders, setAllOrders] = useState<Order[]>([]); 
  const [orders, setOrders] = useState<Order[]>([]); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [totalOrders, setTotalOrders] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");

  const navigate = useNavigate();
  const userId = localStorage.getItem("userid");

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await axiosInstance.get(
        `orders/getOrderById/${userId}`
      );

      const fetchedOrders: Order[] = res.data || [];
      setAllOrders(fetchedOrders);
      setTotalOrders(fetchedOrders.length);
      setTotalPages(Math.ceil(fetchedOrders.length / itemsPerPage));
    } catch (error) {
      console.error("Error fetching orders:", error);
      setError("Failed to load orders");
      setAllOrders([]);
      setOrders([]);
      setTotalOrders(0);
      setTotalPages(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let filtered = allOrders.filter(
      (order) =>
        order.order_id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    setTotalOrders(filtered.length);
    setTotalPages(Math.ceil(filtered.length / itemsPerPage));

    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    setOrders(filtered.slice(start, end));
  }, [allOrders, searchQuery, currentPage, itemsPerPage]);

  const handleCancelOrder = async (orderId: string, status: string) => {
    if (status === "Confirmed") {
      alert("This order is already confirmed and cannot be cancelled.");
      return;
    }

    try {
      await axiosInstance.put(
        `orders/update-status/${orderId}`,
        { status: "Cancelled" }
      );
      fetchOrders(); 
    } catch (error) {
      console.error("Error cancelling order:", error);
      alert("Failed to cancel order. Please try again.");
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handlePageChange = (pageNumber: number) => {
    if (pageNumber > 0 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-xl text-gray-700">Loading your orders...</p>
      </div>
    );
  }

  if (error) {
    return <ComponentError />;
  }

  return (
    <div className="min-h-screen bg-gray-100 font-inter">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          My Orders
        </h1>

        {/* 🔹 Search bar */}
        <div className="mb-6 flex justify-end">
          <input
            type="text"
            placeholder="Search by Order ID or Name"
            value={searchQuery}
            onChange={(e) => {
              setCurrentPage(1); 
              setSearchQuery(e.target.value);
            }}
            className="px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-red-400 w-full sm:w-1/3"
          />
        </div>

        {orders.length === 0 ? (
          <p className="text-center text-gray-600 text-lg py-10">
            No matching orders found.
          </p>
        ) : (
          <>
            {/* Pagination controls */}
            <div className="flex justify-between items-center mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="px-4 py-2 bg-red-600 text-white mr-2 rounded-lg hover:bg-red-700 disabled:opacity-50"
                >
                  Previous
                </button>
                <select
                  value={currentPage}
                  onChange={(e) => handlePageChange(Number(e.target.value))}
                  className="px-4 py-2 border border-gray-300 rounded-lg bg-white"
                >
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (pageNumber) => (
                      <option key={pageNumber} value={pageNumber}>
                        Page {pageNumber} of {totalPages}
                      </option>
                    )
                  )}
                </select>
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 bg-red-600 text-white ml-2 rounded-lg hover:bg-red-700 disabled:opacity-50"
                >
                  Next
                </button>
              </div>
              <div className="text-gray-600 text-sm">
                Showing {orders.length} of {totalOrders} orders
              </div>
            </div>

            {/* Orders table */}
            <div className="overflow-x-auto">
              <table className="min-w-full bg-white border border-gray-200 rounded-lg">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="py-3 px-4 text-left text-sm font-semibold text-gray-600">
                      Order ID
                    </th>
                    <th className="py-3 px-4 text-left text-sm font-semibold text-gray-600">
                      Name
                    </th>
                    <th className="py-3 px-4 text-left text-sm font-semibold text-gray-600">
                      Date
                    </th>
                    <th className="py-3 px-4 text-left text-sm font-semibold text-gray-600">
                      Time
                    </th>
                    <th className="py-3 px-4 text-left text-sm font-semibold text-gray-600">
                      Status
                    </th>
                    <th className="py-3 px-4 text-left text-sm font-semibold text-gray-600">
                      Coupon
                    </th>
                    <th className="py-3 px-4 text-left text-sm font-semibold text-gray-600">
                      Total
                    </th>
                    <th className="py-3 px-4 text-left text-sm font-semibold text-gray-600">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {orders.map((order) => (
                    <tr
                      key={order.order_id}
                      onClick={() =>
                        navigate(`/order-details/${order.order_id}`)
                      }
                      className="hover:bg-gray-50 cursor-pointer transition-colors duration-150"
                    >
                      <td className="py-3 px-4 text-sm font-semibold">
                        {order.order_id}
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-700">
                        {order.name}
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-700">
                        {(() => {
                          const d = new Date(order.order_date);
                          const day = String(d.getDate()).padStart(2, '0');
                          const month = String(d.getMonth() + 1).padStart(2, '0');
                          const year = d.getFullYear();
                          return `${day}/${month}/${year}`;
                        })()}
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-700">
                        {(() => {
                          let timeStr = order.order_time;
                          let [hour, minute] = timeStr.split(':');
                          hour = String(Number(hour));
                          let h = Number(hour);
                          let m = minute;
                          let ampm = h >= 12 ? 'PM' : 'AM';
                          h = h % 12;
                          if (h === 0) h = 12;
                          return `${h}:${m} ${ampm}`;
                        })()}
                      </td>
                      <td className="py-3 px-4 text-sm">
                        <span
                          className={`px-2 py-1 inline-flex text-xs font-semibold rounded-full ${
                            order.order_status === "Delivered"
                              ? "bg-green-100 text-green-800"
                              : order.order_status === "Pending"
                              ? "bg-yellow-100 text-yellow-800"
                              : order.order_status === "Cancelled"
                              ? "bg-red-200 text-red-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {order.order_status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-green-700">
                        ₹{(order.coupondiscount ?? 0).toFixed(2)}
                      </td>
                      <td className="py-3 px-4 text-sm text-red-600 font-bold">
                        ₹{(order.payableAmount ?? 0).toFixed(2)}
                      </td>
                      <td className="py-3 px-4 text-sm">
                        {order.order_status === "Cancelled" ||
                        order.order_status === "Delivered" ? (
                          <span className="text-red-500 italic">No Action</span>
                        ) : (
                          <button
                            onClick={(e) => {
                              e.stopPropagation(); 
                              handleCancelOrder(
                                order.order_id,
                                order.order_status
                              );
                            }}
                            disabled={order.order_status === "Confirmed"}
                            className={`px-4 py-2 rounded-lg text-white font-medium transition-colors duration-150 ${
                              order.order_status === "Confirmed"
                                ? "bg-gray-400 cursor-not-allowed"
                                : "bg-red-500 hover:bg-red-700"
                            }`}
                          >
                            Cancel
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default MyOrdersList;
