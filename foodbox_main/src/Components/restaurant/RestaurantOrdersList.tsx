import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from '../../utils/axiosInstance';
import ComponentError from "../../Pages/Common/ComponentError";

interface Order {
  order_id: string;
  order_date: string;
  order_time: string;
  order_status: string;
  name: string;
  mobile: string;
  payableAmount: number;
}

const RestaurantOrdersList: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const restaurantId = localStorage.getItem("restaurant_id");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const response = await axiosInstance.get(
          `orders/paginated-restaurant-orders/${restaurantId}`
        );
        setOrders(response.data.orders || []);
        setError(false);
      } catch (err) {
        console.error("Error fetching orders:", err);
        setError(true);
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [restaurantId]);

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.order_id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.mobile.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter
      ? order.order_status.toLowerCase() === statusFilter.toLowerCase()
      : true;

    const matchesDate =
      (!startDate || new Date(order.order_date) >= new Date(startDate)) &&
      (!endDate || new Date(order.order_date) <= new Date(endDate));

    return matchesSearch && matchesStatus && matchesDate;
  });

  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
  const paginatedOrders = filteredOrders.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (pageNumber: number) => {
    if (pageNumber > 0 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-xl text-gray-700">Loading orders...</p>
      </div>
    );
  }

if (error) {
    return <ComponentError />;
  }

  return (
    <div className="min-h-screen bg-gray-100  font-inter">
      <div className="max-w-6xl mx-auto bg-white rounded-lg shadow-xl p-6">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-8 text-center">
           Orders
        </h1>

        {/* 🔹 Filters & Search */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Status</option>
            <option value="Placed">Placed</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Delivered">Delivered</option>
            <option value="Cancelled">Cancelled</option>
          </select>

          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md"
          />
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md"
          />

          <input
            type="text"
            placeholder="Search by OrderID, Username, Mobile"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md flex-grow"
          />
        </div>

        {filteredOrders.length === 0 ? (
          <p className="text-center text-gray-600 text-lg py-10">
            No orders found.
          </p>
        ) : (
          <>
            <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0 mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50"
                >
                  Previous
                </button>
                <span className="px-2 text-gray-700">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50"
                >
                  Next
                </button>
              </div>
              <div className="text-gray-600 text-sm">
                Showing {paginatedOrders.length} of {filteredOrders.length} filtered orders
              </div>
            </div>

            {/* Orders Table */}
            <div className="overflow-x-auto">
              <table className="min-w-full bg-white border border-gray-200 rounded-lg">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="py-3 px-4 text-left text-sm font-semibold">
                      Order ID
                    </th>
                    <th className="py-3 px-4 text-left text-sm font-semibold">
                      Date
                    </th>
                    <th className="py-3 px-4 text-left text-sm font-semibold">
                      Time
                    </th>
                    <th className="py-3 px-4 text-left text-sm font-semibold">
                      User
                    </th>
                    <th className="py-3 px-4 text-left text-sm font-semibold">
                      Mobile
                    </th>
                    <th className="py-3 px-4 text-left text-sm font-semibold">
                      Status
                    </th>
                    <th className="py-3 px-4 text-left text-sm font-semibold">
                      Payable
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {paginatedOrders.map((order) => (
                    <tr
                      key={order.order_id}
                      onClick={() =>
                        navigate(`orderdetailsrestaurant/${order.order_id}`)
                      }
                      className="hover:bg-gray-50 cursor-pointer"
                    >
                      <td className="py-3 px-4">{order.order_id}</td>
                      <td className="py-3 px-4">
                        {(() => {
                          const d = new Date(order.order_date);
                          const day = String(d.getDate()).padStart(2, '0');
                          const month = String(d.getMonth() + 1).padStart(2, '0');
                          const year = d.getFullYear();
                          return `${day}/${month}/${year}`;
                        })()}
                      </td>
                      <td className="py-3 px-4">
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
                      <td className="py-3 px-4">{order.name}</td>
                      <td className="py-3 px-4">{order.mobile}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-2 py-1 inline-flex text-xs font-semibold rounded-full ${
                            order.order_status === "Delivered"
                              ? "bg-green-100 text-green-800"
                              : order.order_status === "Pending"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {order.order_status}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-bold text-red-600">
                        ₹{(order.payableAmount ?? 0).toFixed(2)}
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

export default RestaurantOrdersList;
