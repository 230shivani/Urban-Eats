export default function OurChefsShimmer(){
    return (
        <section className="py-12 bg-gray-50">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-pulse">
    {/* Heading skeleton */}
    <div className="h-8 w-64 bg-gray-300 rounded mx-auto mb-10"></div>

    {/* Chefs Grid Skeleton */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col"
        >
          {/* Image skeleton */}
          <div className="w-full h-64 bg-gray-300"></div>

          {/* Text skeleton */}
          <div className="p-4 text-center flex flex-col items-center">
            <div className="h-5 w-32 bg-gray-300 rounded mb-3"></div>
            <div className="h-4 w-24 bg-gray-300 rounded mb-2"></div>
            <div className="h-3 w-3/4 bg-gray-300 rounded"></div>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

    );
}