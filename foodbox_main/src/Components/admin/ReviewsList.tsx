import { useEffect, useState } from "react";
import { reviewItem } from "../../utils";
import axiosInstance from "../../utils/axiosInstance";
const ReviewsList: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [items, setItems] = useState<reviewItem[]>([]);

  const fetchList = async () => {
    try {
      const response = await axiosInstance.get(`/restaurant/reviews`);
      setItems(response.data.reviews);
    } catch (err) {
      console.error(err);
      setError("Failed to load Reviews.");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchList();
  }, []);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Reviews</h2>
        <div className="flex gap-3"></div>
      </div>
      {error ? (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg">
          {error}
        </div>
      ) : (
        <>
          <div className="mb-4 flex items-center gap-3">
            <span className="text-sm text-gray-500">
              {items.length} Reviews
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full text-sm text-left border rounded-xl">
              <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
                <tr>
                  <th className="px-4 py-3">Restaurant ID</th>
                  <th className="px-4 py-3">Restaurant Name</th>
                  <th className="px-4 py-3">No.of reviews</th>
                  <th className="px-4 py-3">Average Rating</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={6} className="text-center py-6 text-gray-500">
                      <span className="animate-spin inline-block h-6 w-6 border-4 border-t-transparent border-[#e52b34] rounded-full" />{" "}
                      Loading...
                    </td>
                  </tr>
                ) : items.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-8 text-gray-400">
                      No Reviews found.
                    </td>
                  </tr>
                ) : (
                  items.map((review) => (
                    <tr key={review.restaurant_id} className="border-t hover:bg-gray-50">
                      <td className="px-4 py-3 text-green-600">
                        {review.restaurant_id}
                      </td>
                      <td className="px-4 py-3 text-green-600">
                        {review.restaurant_name}
                      </td>
                      <td className="px-4 py-3">{review.count}</td>
                      <td className="px-4 py-3">{review.average}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
};

export default ReviewsList;
