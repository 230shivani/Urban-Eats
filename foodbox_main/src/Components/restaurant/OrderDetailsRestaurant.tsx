import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import ConfirmationModal from "../modals/ConfirmationModal";
import InvoicePDF from "../shared/InvoicePdf";
import { toast } from "react-toastify";
import axiosInstance from "../../utils/axiosInstance";

interface OrderItem {
  srno: number;
  order_id: string;
  restaurant_id: string;
  menu_id: string;
  price: string;
  discounted_price: string;
  quantity: number;
  discount_percentage: string;
  payment_upi: string;
  payment_cash: string;
  isactive: number;
  createdon: string;
  updatedon: string;
  dish_name: string;
  description: string;
  menu_price: string;
  discount: string;
  category: string;
  dish_img: string;
}

interface OrderDetailData {
  srno: number;
  order_id: string;
  order_date: string;
  order_time: string;
  order_status:
  | "Placed"
  | "Confirmed"
  | "Ready"
  | "Delivered"
  | "Cancelled"
  | "Pending";
  userid: string;
  totalOriginalPrice: number;
  totalDishDiscount: number;
  promoCode: string;
  coupondiscount: number;
  additionaldiscount: number;
  payableAmount: number;
  payment_cash: number;
  payment_online: string;
  paymentstatus: string;
  billstatus: number;
  costamount: number;
  customer_note: string | null;
  admin_note: string | null;
  restaurant_note: string | null;
  delivery_partner_note: string | null;
  delivery_partner: string | null;
  delivery_status: "Pending" | "Picked Up" | "Delivered" | "Cancelled";
  isactive: number;
  createdon: string;
  createdby: string;
  updatedon: string;
  updatedby: string;
  username: string;
  name: string;
  email: string;
  gender: string | null;
  mobile: string;
  usertype: string;
  profile_url?: string;
  restaurant_id: string;
  venue_id: string;
  venue_name: string;
  type: string;
  address_id: string;
  full_address: string;
  city_id: string;
  is_default: number;
  items: OrderItem[];
}

const OrderDetailsRestaurant: React.FC = () => {
  const { order_id } = useParams<{ order_id: string }>();
  const [error, setError] = useState<string | null>(null);
  const [restaurantNote, setRestaurantNote] = useState<string>("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState("");
  const [modalMessage, setModalMessage] = useState("");
  const [modalOnConfirm, setModalOnConfirm] = useState<() => void>(() => { });
  const navigate = useNavigate();

  const [order, setOrder] = useState<OrderDetailData | null>(null);
  const [loading, setLoading] = useState(true);
  const [additionaldiscount, setAdditionalDiscount] = useState(0);
  const api = import.meta.env.VITE_API_BASE_URL;

  useEffect(() => {
    if (!order_id) return;

    const fetchOrder = async () => {
      try {
        setLoading(true);
        const { data } = await axiosInstance.get<OrderDetailData>(
          `orders/${order_id}`
        );
        setOrder(data);
        setAdditionalDiscount(data.additionaldiscount);
      } catch (err) {
        console.error("Failed to fetch order details:", err);
        setOrder(null);
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [order_id]);

  const handleNotesSave = async () => {
    try {
      await axiosInstance.post(`orders/update-restaurant-note`, {
        order_id: order?.order_id,
        restaurant_note: restaurantNote,
      });
      toast.success("Notes saved successfully!");
    } catch (err) {
      console.error("Error saving notes:", err);
      toast.error("Failed to save notes.");
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Confirmed":
        return "bg-emerald-100 text-emerald-700";
      case "Placed":
      case "Pending":
        return "bg-amber-100 text-amber-700";
      case "Ready":
      case "Picked Up":
        return "bg-purple-100 text-purple-700";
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

  const handleOrderStatusChange = async (
    newStatus: OrderDetailData["order_status"]
  ) => {
    if (!order) return;

    const confirmChange = async () => {
      try {
        await axiosInstance.put(`orders/update-order-status`, {
          order_id: order.order_id,
          order_status: newStatus,
        });
        setOrder((prevOrder) =>
          prevOrder ? { ...prevOrder, order_status: newStatus } : null
        );
      } catch (err) {
        console.error("Error updating order status:", err);
        setError("Failed to update order status.");
      } finally {
        setIsModalOpen(false);
      }
    };

    setModalTitle("Change Order Status");
    setModalMessage(`Change the order status to "${newStatus}"?`);
    setModalOnConfirm(() => confirmChange);
    setIsModalOpen(true);
  };

  const handleDeliveryStatusChange = async (
    newStatus: OrderDetailData["delivery_status"]
  ) => {
    if (!order) return;

    const confirmDeliveryChange = async () => {
      try {
        await axiosInstance.put(`orders/update-delivery-status`, {
          order_id: order.order_id,
          delivery_status: newStatus,
        });
        setOrder((prevOrder) =>
          prevOrder ? { ...prevOrder, delivery_status: newStatus } : null
        );
      } catch (err) {
        console.error("Error updating delivery status:", err);
        setError("Failed to update delivery status.");
      } finally {
        setIsModalOpen(false);
      }
    };
    setModalTitle("Change Delivery Status");
    setModalMessage(`Change delivery status to "${newStatus}"?`);
    setModalOnConfirm(() => confirmDeliveryChange);
    setIsModalOpen(true);
  };

  const handlePaymentStatusChange = async () => {
    if (!order) return;
    const { order_id, payment_cash, payment_online } = order;

    let paymentstatus = "";
    if (payment_cash + parseFloat(payment_online) === order.payableAmount)
      paymentstatus = "Paid";
    else if (payment_cash + parseFloat(payment_online) < order.payableAmount)
      paymentstatus = "Due";
    else if (payment_cash + parseFloat(payment_online) > order.payableAmount)
      paymentstatus = "Overpaid";

    const confirmPaymentStatusChange = async () => {
      try {
        await axiosInstance.put(`orders/addreceivedamount/${order_id}`, {
          cashPayment: payment_cash,
          onlinePayment: payment_online,
          paymentstatus,
        });

        order.paymentstatus = paymentstatus;
        setIsModalOpen(false);
      } catch (err) {
        console.error("Error updating payment status:", err);
        setError("Failed to update payment status.");
      } finally {
        setIsModalOpen(false);
      }
    };

    setModalTitle("Update Payment Status");
    setModalMessage("Save updated payment details?");
    setModalOnConfirm(() => confirmPaymentStatusChange);
    setIsModalOpen(true);
  };

  const handlePrintInvoice = () => {
    if (!order) return;
    const printWindow = window.open("", "_blank");
    if (!printWindow) return alert("Please allow popups to print the invoice");

    const invoiceContent = `...`; // omitted for brevity — same as your current invoice HTML
    printWindow.document.write(invoiceContent);
    printWindow.document.close();
  };

  const handleUpdateDiscount = async () => {
    try {
      if (!order) return;

      const res = await axiosInstance.put(
        `orders/updateDiscount/${order.order_id}`,
        { additionaldiscount: additionaldiscount }
      );

      const { payment_cash, payment_online } = order;

      let paymentstatus = "";
      if (payment_cash + parseFloat(payment_online) === res.data.order.payableAmount)
        paymentstatus = "Paid";
      else if (payment_cash + parseFloat(payment_online) < res.data.order.payableAmount)
        paymentstatus = "Due";
      else if (payment_cash + parseFloat(payment_online) > res.data.order.payableAmount)
        paymentstatus = "Overpaid";

      await axiosInstance.put(`orders/addreceivedamount/${order_id}`, {
        cashPayment: payment_cash,
        onlinePayment: payment_online,
        paymentstatus,
      });

      setOrder((prevOrder) =>
        prevOrder
          ? { ...prevOrder, payableAmount: res.data.order.payableAmount }
          : ({} as OrderDetailData)
      );
      order.paymentstatus = paymentstatus;

      toast.success("Discount updated successfully!");
    } catch (error) {
      toast.error("Error updating discount");
    }
  };

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="animate-pulse text-gray-600 text-lg">
          Loading order details...
        </div>
      </div>
    );

  if (!order)
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <p className="text-xl text-red-600">Failed to fetch order details.</p>
      </div>
    );

  return (
    <section className="bg-gray-100 min-h-screen">
      <div className="mx-auto max-w-[1600px]">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-10">
          {/* Header */}

          <div className="flex flex-wrap md:flex-nowrap justify-between items-start md:items-center mb-6 border-b pb-4 gap-4">
            {/* Left Section */}
            <div className="min-w-0 w-full md:w-auto">
              <button
                onClick={() => navigate(-1)}
                className="flex items-center text-gray-600 hover:text-gray-900 mb-2 bg-gray-200 hover:bg-gray-300 py-1 px-4 rounded-full"
              >
                ← Back
              </button>
              <h1 className="text-2xl md:text-3xl font-extrabold text-gray-800 break-words">
                Order #{order.order_id}
              </h1>
              <p className="text-sm text-gray-500 break-words">
                Placed on {order.order_date.split("T")[0]} at {order.order_time}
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
                <select
                  id={`order-status-${order.order_id}`}
                  value={order.order_status}
                  onChange={(e) =>
                    handleOrderStatusChange(
                      e.target.value as OrderDetailData["order_status"]
                    )
                  }
                  className={`px-4 py-1.5 rounded-full text-sm font-semibold border ${getStatusColor(
                    order.order_status
                  )} w-full sm:w-auto`}
                >
                  {["Placed", "Confirmed", "Ready", "Delivered", "Cancelled"].map(
                    (status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    )
                  )}
                </select>
              </div>


              <div className="flex flex-col space-y-1">
                <label
                  htmlFor={`delivery-status-${order.order_id}`}
                  className="text-sm font-medium text-gray-900 text-center"
                >
                  Delivery Status
                </label>
                <select
                  id={`delivery-status-${order.order_id}`}
                  value={order.delivery_status}
                  onChange={(e) =>
                    handleDeliveryStatusChange(
                      e.target.value as OrderDetailData["delivery_status"]
                    )
                  }
                  className={`px-4 py-1.5 rounded-full text-sm font-semibold border ${getStatusColor(
                    order.delivery_status
                  )} w-full sm:w-auto`}
                >
                  {["Pending", "Picked Up", "Delivered", "Cancelled"].map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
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

          {/* Price & Notes Section */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Payment & Price Details */}
            <div className="p-4 sm:p-5 bg-gray-50 rounded-xl border">
              <h2 className="text-base sm:text-lg font-semibold text-gray-800 border-b pb-2 mb-3">
                Payment & Price Details
              </h2>

              <div className="text-sm sm:text-base text-gray-700 space-y-2">
                <div className="flex justify-between flex-wrap">
                  <span>Total Price</span>
                  <span>₹{order.totalOriginalPrice.toFixed(2)}</span>
                </div>

                <div className="flex justify-between flex-wrap text-green-600">
                  <span>Dish Discount</span>
                  <span>-₹{order.totalDishDiscount.toFixed(2)}</span>
                </div>

                {order.promoCode && (
                  <div className="flex justify-between flex-wrap">
                    <span>Promo ({order.promoCode})</span>
                    <span>-₹{order.coupondiscount.toFixed(2)}</span>
                  </div>
                )}

                <div className="flex justify-between items-center mt-2 flex-wrap gap-2">
                  <span>Additional Discount</span>
                  <input
                    type="number"
                    value={additionaldiscount}
                    onChange={
                      (e) => {
                        setAdditionalDiscount(parseFloat(e.target.value));
                      }
                    }
                    className="border rounded-md px-2 py-1 w-24 text-right text-sm sm:text-base"
                  />
                </div>

                <div>
                  <button className="bg-[#e52b34] text-white px-3 py-1 rounded-md" onClick={handleUpdateDiscount}>Update Discount</button>
                </div>

                <div className="flex justify-between flex-wrap font-bold text-gray-800 border-t pt-2 mt-2">
                  <span>Payable Amount</span>
                  <span>₹{order.payableAmount.toFixed(2)}</span>
                </div>

                <div className="flex justify-between items-center flex-wrap mt-2 gap-2">
                  <span>Cash</span>
                  <input
                    type="number"
                    value={order.payment_cash ?? 0}
                    onChange={(e) => {
                      const val = parseFloat(e.target.value) || 0;
                      setOrder((prev) =>
                        prev ? { ...prev, payment_cash: val } : null
                      );
                    }}
                    className="border rounded-md px-2 py-1 w-24 text-right text-sm sm:text-base"
                  />
                </div>

                <div className="flex justify-between items-center flex-wrap mt-2 gap-2">
                  <span>UPI</span>
                  <input
                    type="number"
                    value={order.payment_online ?? 0}
                    onChange={(e) => {
                      const val = parseFloat(e.target.value) || 0;
                      setOrder((prev) =>
                        prev ? { ...prev, payment_online: val.toString() } : null
                      );
                    }}
                    className="border rounded-md px-2 py-1 w-24 text-right text-sm sm:text-base"
                  />
                </div>

                <div className="flex justify-between flex-wrap border-t pt-2 font-medium mt-2">
                  <span>Total Paid</span>
                  <span>
                    ₹
                    {(
                      order.payment_cash +
                      parseFloat(order.payment_online ?? "0")
                    )}
                  </span>
                </div>

                <div className="flex justify-between pt-2 font-medium mt-2 flex-wrap">
                  <span className="text-red-600">Remaining</span>
                  <span>
                    ₹
                    {(
                      order.payableAmount -
                      order.payment_cash -
                      parseFloat(order.payment_online ?? "0")
                    )}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  onClick={handlePaymentStatusChange}
                  className="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-md shadow-sm text-sm sm:text-base transition"
                >
                  Update Payment
                </button>
                <InvoicePDF order={order} />
              </div>
            </div>

            {/* Notes Section */}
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
                  <strong>Delivery Partner:</strong>{" "}
                  {order.delivery_partner_note || "N/A"}
                </p>

                <div className="mt-3">
                  <label className="block font-medium mb-1">Restaurant Note:</label>
                  <textarea
                    value={order.restaurant_note || restaurantNote}
                    onChange={(e) => setRestaurantNote(e.target.value)}
                    placeholder="Add notes for the restaurant"
                    className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-400 text-sm sm:text-base"
                    rows={3}
                  ></textarea>
                  <button
                    onClick={handleNotesSave}
                    className="mt-2 bg-gray-800 hover:bg-gray-900 text-white px-4 py-1.5 rounded-md text-sm sm:text-base transition"
                  >
                    Save Note
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>

        {error && (
          <div className="text-center mt-6">
            <p className="text-red-600 font-semibold">{error}</p>
          </div>
        )}

        <ConfirmationModal
          isOpen={isModalOpen}
          title={modalTitle}
          message={modalMessage}
          onClose={() => setIsModalOpen(false)}
          onConfirm={modalOnConfirm}
        />
      </div>
    </section>
  );
};

export default OrderDetailsRestaurant;


