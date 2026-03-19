export default function RestaurantCardShimmer(){
    return (
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col h-full animate-pulse">
  {/* Image Skeleton */}
  <div className="relative w-full h-48 sm:h-56 bg-gray-300 rounded-t-2xl">
    <div className="absolute top-3 left-3 h-5 w-20 bg-gray-400 rounded-full"></div>
  </div>

  {/* Content Skeleton */}
  <div className="p-5 flex flex-col flex-grow">
    {/* Title */}
    <div className="h-6 w-3/4 bg-gray-300 rounded mb-2"></div>

    {/* Description */}
    <div className="h-4 w-full bg-gray-300 rounded mb-1"></div>
    <div className="h-4 w-5/6 bg-gray-300 rounded mb-3"></div>

    {/* Rating & Delivery Time */}
    <div className="flex items-center justify-between mb-4 mt-auto">
      <div className="flex items-center space-x-2">
        <div className="h-4 w-8 bg-gray-300 rounded"></div>
        <div className="h-4 w-6 bg-gray-300 rounded"></div>
      </div>
      <div className="flex items-center space-x-2">
        <div className="h-4 w-6 bg-gray-300 rounded"></div>
        <div className="h-4 w-10 bg-gray-300 rounded"></div>
      </div>
    </div>

    {/* Type */}
    <div className="h-4 w-1/3 bg-gray-300 rounded mb-2"></div>

    {/* Location */}
    <div className="h-4 w-2/3 bg-gray-300 rounded mb-5"></div>

    {/* Button */}
    <div className="h-10 w-full bg-gray-300 rounded-md"></div>
  </div>
</div>

    );
}