import OurChefsShimmer from "./our-chefs-shimmer";

export default function RestaurandDetailsShimmer(){
    return (
        <div className="w-full">
            <section className="bg-gray-100 py-12 min-h-screen">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row gap-8 animate-pulse">
                    
                    {/* LEFT SIDE: Restaurant Info Skeleton */}
                    <div className="lg:w-1/3 bg-white rounded-2xl shadow-xl p-6 flex flex-col items-center lg:items-start">
                        <div className="w-full max-w-[600px] h-48 sm:h-56 bg-gray-300 rounded-xl mb-6"></div>

                        <div className="h-8 w-3/4 bg-gray-300 rounded mb-3"></div>
                        <div className="h-6 w-20 bg-gray-200 rounded-full mb-4"></div>

                        <div className="h-4 w-1/3 bg-gray-300 rounded mb-3"></div>

                        {/* Details */}
                        <div className="space-y-3 w-full">
                        <div className="h-4 w-5/6 bg-gray-300 rounded"></div>
                        <div className="h-4 w-2/3 bg-gray-300 rounded"></div>
                        <div className="h-4 w-3/4 bg-gray-300 rounded"></div>
                        <div className="h-4 w-1/2 bg-gray-300 rounded"></div>
                        <div className="h-4 w-2/3 bg-gray-300 rounded"></div>
                        <div className="h-4 w-3/4 bg-gray-300 rounded"></div>
                        <div className="h-4 w-1/3 bg-gray-300 rounded"></div>
                        </div>
                    </div>

                    {/* RIGHT SIDE: Dishes + Filters Skeleton */}
                    <div className="lg:w-2/3 flex flex-col">
                        {/* Header Filters */}
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
                        <div className="h-6 w-48 bg-gray-300 rounded"></div>
                        
                        <div className="flex items-center gap-4 w-full sm:w-auto">
                            <div className="h-10 w-full sm:w-64 bg-gray-300 rounded-lg"></div>
                            <div className="h-10 w-28 bg-gray-300 rounded-lg"></div>
                            <div className="h-10 w-24 bg-gray-300 rounded-lg"></div>
                        </div>
                        </div>

                        {/* Dishes Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-6">
                        {Array.from({ length: 6 }).map((_, i) => (
                            <div key={i} className="bg-white rounded-xl shadow-md p-4 flex flex-col">
                            <div className="h-40 w-full bg-gray-300 rounded-lg mb-4"></div>
                            <div className="h-5 w-3/4 bg-gray-300 rounded mb-2"></div>
                            <div className="h-4 w-1/2 bg-gray-300 rounded mb-2"></div>
                            <div className="h-4 w-1/4 bg-gray-300 rounded mb-4"></div>
                            <div className="h-9 w-full bg-gray-300 rounded-md mt-auto"></div>
                            </div>
                        ))}
                        </div>

                        {/* Rating Section */}
                        <div className="mt-8">
                        <div className="h-6 w-32 bg-gray-300 rounded mb-4"></div>
                        <div className="flex flex-col gap-2">
                            {Array.from({ length: 3 }).map((_, i) => (
                            <div key={i} className="h-4 w-full bg-gray-300 rounded"></div>
                            ))}
                        </div>
                        </div>
                    </div>
                    </div>
                </div>
            </section>
            <div>
                <OurChefsShimmer />
            </div>
        </div>
    );
}