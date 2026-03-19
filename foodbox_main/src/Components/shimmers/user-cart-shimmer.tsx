import { useEffect, useState } from "react"

export default function UserCartShimmer(){
    const [shimmerItems, setShimmerItems] = useState<number>(0);

    function generateRandomNumber(){
        let minNum = 5;
        let maxNum = 10;
        return Math.floor(Math.random() * (maxNum - minNum +1)) + minNum;
    }

    useEffect(()=>{
        let numberOfItems = generateRandomNumber();
        setShimmerItems(numberOfItems);
    }, []);


    return (
        <div className="p-4 animate-pulse">
      {/* Header shimmer */}
      <div className="flex justify-between items-center mb-4">
        <div className="h-8 w-48 bg-gray-300 rounded"></div>
        <div className="h-8 w-24 bg-gray-200 rounded"></div>
      </div>

      {/* Cart item shimmer cards */}
      {Array.from({length: shimmerItems}).map((_, i) => (
        <div
          key={i}
          className="flex flex-col sm:flex-row gap-4 p-4 border rounded-lg shadow-sm bg-gray-50 mb-4"
        >
          {/* Image shimmer */}
          <div className="w-24 h-24 bg-gray-300 rounded"></div>

          {/* Text details shimmer */}
          <div className="flex-grow space-y-2">
            <div className="h-5 w-3/4 bg-gray-300 rounded"></div>
            <div className="h-4 w-1/2 bg-gray-200 rounded"></div>
            <div className="h-5 w-1/3 bg-gray-300 rounded"></div>
          </div>

          {/* Buttons shimmer */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gray-300 rounded"></div>
            <div className="w-6 h-4 bg-gray-200 rounded"></div>
            <div className="w-8 h-8 bg-gray-300 rounded"></div>
            <div className="ml-4 w-6 h-6 bg-gray-200 rounded-full"></div>
          </div>
        </div>
      ))}

      {/* Subtotal and checkout shimmer */}
      <div className="text-right mt-6 space-y-3">
        <div className="h-6 w-40 bg-gray-300 rounded ml-auto"></div>
        <div className="h-10 w-48 bg-gray-400 rounded ml-auto"></div>
      </div>
    </div>
    )
}