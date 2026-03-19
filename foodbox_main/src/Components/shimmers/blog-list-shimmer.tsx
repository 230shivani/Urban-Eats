import { useEffect, useState } from "react";

export default function BlogListShimmer(){
    const [shimmerRows, setShimmerRows] = useState<number>(0);

    function generateRandomNumber(){
        let minNum = 5;
        let maxNum = 10;
        return Math.floor(Math.random() * (maxNum - minNum +1)) + minNum;
    }

    useEffect(()=>{
        let numberOfRows = generateRandomNumber();
        setShimmerRows(numberOfRows);
    }, []);

    return (
         <div className="p-4 animate-pulse">
      {/* Header + Button */}
      {/* <div className="flex justify-between items-center mb-6">
        <div className="h-8 bg-gray-300 rounded w-1/3"></div>
        <div className="h-10 bg-gray-300 rounded w-28"></div>
      </div>

      {/* Search Input */}
      {/* <div className="mb-4 flex items-center gap-3">
        <div className="h-10 bg-gray-300 rounded-md w-full max-w-md"></div>
        <div className="h-5 bg-gray-200 rounded w-32"></div>
      </div>  */}

      {/* Table Shimmer */}
      <div className="overflow-x-auto border rounded-xl">
        <table className="min-w-full text-sm text-left border-collapse">
          {/* <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
            <tr>
              {["Title", "Author", "Category Name", "Tags", "Created", "Actions"].map(
                (header) => (
                  <th key={header} className="px-4 py-3">
                    {header}
                  </th>
                )
              )}
            </tr>
          </thead> */}
          <tbody>
            {Array.from({ length: shimmerRows }).map((_, i) => (
              <tr key={i} className="border-t">
                {/* Title with image shimmer */}
                <td className="px-4 py-3 flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-300 rounded"></div>
                  <div className="h-4 bg-gray-300 rounded w-40"></div>
                </td>

                {/* Author */}
                <td className="px-4 py-3">
                  <div className="h-4 bg-gray-300 rounded w-24"></div>
                </td>

                {/* Category */}
                <td className="px-4 py-3">
                  <div className="h-4 bg-gray-300 rounded w-20"></div>
                </td>

                {/* Tags */}
                <td className="px-4 py-3">
                  <div className="h-4 bg-gray-300 rounded w-28"></div>
                </td>

                {/* Created On */}
                <td className="px-4 py-3">
                  <div className="h-4 bg-gray-300 rounded w-16"></div>
                </td>

                {/* Actions */}
                <td className="px-4 py-3 flex items-center gap-3 justify-center">
                  <div className="h-4 bg-gray-300 rounded w-10"></div>
                  <div className="h-4 bg-gray-300 rounded w-10"></div>
                  <div className="h-4 bg-gray-300 rounded w-10"></div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Placeholder */}
      <div className="flex justify-between items-center mt-6">
        <div className="h-8 w-24 bg-gray-300 rounded"></div>
        <div className="h-4 w-28 bg-gray-300 rounded"></div>
        <div className="h-8 w-24 bg-gray-300 rounded"></div>
      </div>
    </div>
    );
}