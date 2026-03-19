import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axiosInstance from '../../utils/axiosInstance';
import UserDashboardNavigation from "./UserDashboardNavigation";
import Breadcrumb from "../../Components/shared/BreadCrumb";
import InvoicePDF from "../shared/InvoicePdf";

const OrderDetail: React.FC = () => {
  const { order_id } = useParams<{ order_id: string }>();
  const navigate = useNavigate();
  const api = import.meta.env.VITE_API_BASE_URL;

  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!order_id) return;
    const fetchOrder = async () => {
      try {
        setLoading(true);
        const { data } = await axiosInstance.get(`orders/${order_id}`);
        setOrder(data);
      } catch (err) {
        console.error("Failed to fetch order:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [order_id]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Confirmed":
        return "bg-emerald-100 text-emerald-700";
      case "Pending":
      case "Placed":
        return "bg-amber-100 text-amber-700";
      case "Delivered":
        return "bg-blue-100 text-blue-700";
      case "Cancelled":
        return "bg-rose-100 text-rose-700";
      case "Paid":
        return "bg-green-100 text-green-700";
      case "Due":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <>
      <Breadcrumb
        title="Order Detail"
        paths={[
          { name: "Home", url: "/" },
          { name: "My Orders", url: "/myorders" },
          { name: "Order Detail" },
        ]}
      />

      <section className="bg-gray-100 py-12 min-h-screen">
        <div className="mx-auto px-4 xl:px-12 max-w-[1600px]">
          <div className="flex flex-col lg:flex-row gap-8">
            <UserDashboardNavigation />
            <main className="w-full lg:w-3/4 bg-white rounded-2xl shadow-lg">
              {loading ? (
                <div className="flex items-center justify-center min-h-screen bg-gray-100">
                  <div className="animate-pulse text-gray-600 text-lg">
                    Loading order details...
                  </div>
                </div>
              ) : (
                <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 pt-4 px-4 font-inter rounded-2xl">

                  
                  <div className="flex flex-wrap md:flex-nowrap justify-between items-start md:items-center mb-6 border-b pb-4 gap-4">
                    {/* Left Section */}
                    <div className="min-w-0 w-full md:w-auto">
                      <button
                        onClick={() => navigate(-1)}
                        className="flex items-center text-gray-600 hover:text-gray-900 mb-2 bg-gray-200 hover:bg-gray-300 py-1 px-4 rounded-full"
                      >
                        Back
                      </button>
                      <h1 className="text-2xl md:text-3xl font-extrabold text-gray-800 break-words">
                        Order #{order.order_id}
                      </h1>
                      <p className="text-sm text-gray-500 break-words">
                        Placed on {new Date(order.order_date).toLocaleString()}{" "}
                        at {order.order_time}
                      </p>
                    </div>

                    {/* Right Section */}
                    <div className="flex flex-col sm:flex-row flex-wrap gap-2 w-full md:w-auto justify-start md:justify-end">
                      <div className="flex flex-col space-y-1">
                        <label
                          htmlFor={`order-status-${order.order_id}`}
                          className="text-sm font-medium text-gray-900 text-center"
                        >
                          Order Status
                        </label>
                        <label
                        className={`px-4 py-1.5 rounded-full text-sm font-semibold border ${getStatusColor(
                            order.delivery_status
                          )} w-full sm:w-auto`}>{order.order_status}</label>
                      </div>


                      <div className="flex flex-col space-y-1">
                        <label
                          htmlFor={`delivery-status-${order.order_id}`}
                          className="text-sm font-medium text-gray-900 text-center"
                        >
                          Delivery Status
                        </label>
                        <label
                        className={`px-4 py-1.5 rounded-full text-sm font-semibold border ${getStatusColor(
                            order.delivery_status
                          )} w-full sm:w-auto`}>{order.delivery_status}</label>
                      </div>

                      <div className="flex flex-col space-y-1">
                        <label className="text-sm font-medium text-gray-900 text-center">
                          Payment Status
                        </label>
                        <span
                          className={`px-4 py-1.5 rounded-full text-sm font-semibold ${getStatusColor(
                            order.paymentstatus
                          )} w-full sm:w-auto text-center`}
                        >
                          {order.paymentstatus}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Responsive Grid Layout */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Customer Info */}
                    <div className="p-4 sm:p-5 bg-gray-50 rounded-xl border">
                      <h2 className="flex items-center gap-2 text-base sm:text-lg font-semibold text-gray-800 border-b pb-2 mb-3">
                        {/* <User className="w-5 h-5 text-rose-500" /> */}
                        Customer Information
                      </h2>
                      <div className="space-y-2 text-gray-700 text-sm sm:text-base">
                        <p>
                          <strong>Name:</strong> {order.name}
                        </p>
                        <p>
                          <strong>Mobile:</strong> {order.mobile}
                        </p>
                        <p>
                          <strong>Email:</strong> {order.email}
                        </p>
                        <p>
                          <strong>User ID:</strong> {order.userid}
                        </p>
                      </div>
                    </div>

                    {/* Delivery Details */}
                    <div className="p-4 sm:p-5 bg-gray-50 rounded-xl border">
                      <h2 className="flex items-center gap-2 text-base sm:text-lg font-semibold text-gray-800 border-b pb-2 mb-3">
                        Delivery Details
                      </h2>
                      <div className="space-y-2 text-gray-700 text-sm sm:text-base">
                        <p>
                          <strong>Venue:</strong> {order.venue_name}
                        </p>
                        <p>
                          <strong>Address:</strong> {order.full_address}
                        </p>
                        <p className="flex flex-wrap items-center">
                          <strong>Delivery Status:</strong>
                          <span
                            className={`ml-2 mt-1 sm:mt-0 px-2 py-0.5 rounded-full text-xs sm:text-sm ${getStatusColor(
                              order.delivery_status
                            )}`}
                          >
                            {order.delivery_status}
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="mt-8">
                    <h2 className="flex items-center gap-2 text-lg font-semibold text-gray-800 border-b pb-2 mb-3">
                      Ordered Items
                    </h2>
                    <div className="space-y-3">
                      {order.items.map((item: any, i: number) => (
                      <div
                        key={i}
                        className="flex flex-col sm:flex-row sm:items-center sm:justify-between bg-gray-50 rounded-xl p-3 border hover:shadow-md transition"
                      >
                        {/* Left Section: Image + Info */}
                        <div className="flex flex-col sm:flex-row sm:items-center w-full sm:w-auto">
                          <img
                            src={`${api}${item.dish_img}`}
                            alt={item.dish_name}
                            className="w-20 h-20 sm:w-16 sm:h-16 rounded-lg object-cover mb-2 sm:mb-0 sm:mr-4"
                            onError={(e) => {
                              e.currentTarget.src = "https://placehold.co/80x80?text=Dish";
                            }}
                          />
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold text-gray-800 text-sm sm:text-base truncate sm:whitespace-normal">
                              {item.dish_name}
                            </p>
                            <p className="text-xs sm:text-sm text-gray-600">
                              {item.category} • Qty: {item.quantity}
                            </p>
                            <p className="text-xs sm:text-sm text-gray-700">
                              ₹{item.discounted_price}{" "}
                              {parseFloat(item.discount_percentage) > 0 && (
                                <span className="text-xs text-green-600 ml-1">
                                  ({item.discount_percentage}% off)
                                </span>
                              )}
                            </p>
                          </div>
                        </div>

                        {/* Right Section: Total Price */}
                        <p className="text-right font-bold text-gray-800 text-sm sm:text-base mt-2 sm:mt-0">
                          ₹{(item.discounted_price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    ))}
                    </div>
                  </div>

                  <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
  <div className="p-4 sm:p-5 bg-gray-50 rounded-xl border">
    <h2 className="text-base sm:text-lg font-semibold text-gray-800 border-b pb-2 mb-3">
      Price Details
    </h2>
    <div className="space-y-2 text-gray-700 text-sm sm:text-base">
      {[
        ["Total Price", `₹${order.totalOriginalPrice}`],
        ["Discount", `-₹${order.totalDishDiscount}`, "text-green-600"],
        ["Payable Amount", `₹${order.payableAmount}`, "font-bold border-t pt-2 mt-2"],
        ["Cash", `₹${order.payment_cash}`],
        ["UPI", `₹${order.payment_online}`],
        ["Paid", `₹${order.payment_cash + parseFloat(order.payment_online ?? "0")}`, "font-bold border-t pt-2 mt-2"],
        [
          "Remaining",
          `₹${order.payableAmount -  parseFloat(order.payment_online ?? "0") - order.payment_cash}`,
          "font-bold pt-2 mt-2 text-red-600",
        ],
      ].map(([label, value, extra], idx) => (
        <div
          key={idx}
          className={`flex justify-between flex-wrap ${extra || ""}`}
        >
          <span>{label}</span>
          <span>{value}</span>
        </div>
      ))}
    </div>

    <div className="mt-4">
      <InvoicePDF order={order} />
    </div>
  </div>

  <div className="p-4 sm:p-5 bg-gray-50 rounded-xl border">
    <h2 className="text-base sm:text-lg font-semibold text-gray-800 border-b pb-2 mb-3">
      Notes
    </h2>
    <div className="text-sm sm:text-base text-gray-700 space-y-2">
      <p>
        <strong>Customer:</strong> {order.customer_note || "N/A"}
      </p>
      <p>
        <strong>Admin:</strong> {order.admin_note || "N/A"}
      </p>
      <p>
        <strong>Restaurant:</strong> {order.restaurant_note || "N/A"}
      </p>
      <p>
        <strong>Delivery Partner:</strong>{" "}
        {order.delivery_partner_note || "N/A"}
      </p>
    </div>
  </div>
</div>

                  {/* Footer */}
                  <div className="text-xs text-gray-500 mt-8 text-right border-t pt-3">
                    {/* Created by {order.createdby} •{" "}
          {new Date(order.createdon).toLocaleString()}
          <br />
          Updated by {order.updatedby} •{" "}
          {new Date(order.updatedon).toLocaleString()} */}
                  </div>
                </div>
              )}
            </main>
          </div>
        </div>
      </section>
    </>
  );
};

export default OrderDetail;

