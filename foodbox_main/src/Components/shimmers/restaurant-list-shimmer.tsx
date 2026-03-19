import { useEffect, useState } from "react";
import RestaurantCardShimmer from "./restaurant-card-shimmer";

export default function RestaurantListShimmer(){
    const [shimmerNum, setShimmerNum] = useState<number>(0);

    useEffect(()=>{
        const randNum = Math.random() * (12 - 3) + 3;
        setShimmerNum(randNum);
    }, []);
    
    return (
        <section className="bg-gray-100 py-12 min-h-screen">
            <div className="container mx-auto px-4">
                {/* Header and Search */}
                <div className="animate-pulse flex flex-col sm:flex-row sm:justify-between sm:items-center mb-10 gap-6">
                <div className="h-10 w-72 sm:w-96 bg-gray-300 rounded-lg"></div>
                <div className="h-12 w-full sm:w-80 bg-gray-300 rounded-lg"></div>
                </div>

                {/* Filter Dropdowns */}
                <div className="animate-pulse grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
                <div className="h-12 bg-gray-300 rounded-lg w-full"></div>
                <div className="h-12 bg-gray-300 rounded-lg w-full"></div>
                <div className="h-12 bg-gray-300 rounded-lg w-full"></div>
                </div>

                {/* Restaurant Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {Array.from({ length: shimmerNum }).map((_, i) => (
                    <RestaurantCardShimmer key={i} />
                ))}
                </div>
            </div>
        </section>
    )
}