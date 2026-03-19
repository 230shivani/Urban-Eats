import { useEffect, useState } from "react";

export default function UserFavouriteShimmer(){
    const [shimmerCount, setShimmerCount] = useState<number>(0);

    function generateRandomNumber(){
        let minNum = 5;
        let maxNum = 10;
        return Math.floor(Math.random() * (maxNum - minNum +1)) + minNum;
    }

    useEffect(()=>{
        let randomNumber = generateRandomNumber();
        setShimmerCount(randomNumber);
    }, []);

    return (
        <div className="p-4 animate-pulse">
      {/* Header Placeholder */}
      <div className="flex justify-between items-center mb-4">
        <div className="h-8 bg-gray-300 rounded w-1/3"></div>
        <div className="h-10 bg-gray-300 rounded w-40"></div>
      </div>

      {/* Shimmer List Items */}
      {Array.from({ length: shimmerCount }).map((_, index) => (
        <div
          key={index}
          className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-gray-100 p-4 rounded shadow mb-4"
        >
          <div className="flex items-center gap-4 w-full sm:w-2/3">
            {/* Image Placeholder */}
            <div className="w-24 h-24 bg-gray-300 rounded"></div>

            {/* Text Placeholder */}
            <div className="flex flex-col gap-2 w-full">
              <div className="h-5 bg-gray-300 rounded w-2/3"></div>
              <div className="h-4 bg-gray-300 rounded w-1/3"></div>
              <div className="h-3 bg-gray-300 rounded w-1/4"></div>
              <div className="flex gap-2 mt-2">
                <div className="h-5 bg-gray-300 rounded w-20"></div>
                <div className="h-5 bg-gray-200 rounded w-16"></div>
              </div>
            </div>
          </div>

          {/* Buttons Placeholder */}
          <div className="flex gap-7">
            <div className="h-10 w-28 bg-gray-300 rounded"></div>
            <div className="h-10 w-10 bg-gray-300 rounded-full"></div>
          </div>
        </div>
      ))}
    </div>
    );
}