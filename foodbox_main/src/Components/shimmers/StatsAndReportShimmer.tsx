import React from "react";

const StatsAndReportShimmer: React.FC = () => {
  return (
    <div className="animate-pulse space-y-8">
      
      {/* Chart placeholders */}
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm"
        >
          <div className="h-5 w-1/3 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded mb-4"></div>
          <div className="h-72 w-full bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-lg"></div>
        </div>
      ))}

      {/* Heatmap Table Placeholder */}
      <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
        <div className="h-5 w-1/4 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded mb-4"></div>
        <div className="space-y-2">
          {[...Array(7)].map((_, i) => (
            <div key={i} className="flex space-x-2">
              {[...Array(25)].map((__, j) => (
                <div
                  key={j}
                  className="h-6 w-6 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded"
                ></div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Top Items Placeholder */}
      <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
        <div className="h-5 w-1/3 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded mb-4"></div>
        <div className="h-72 w-full bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-lg"></div>
      </div>
    </div>
  );
};

export default StatsAndReportShimmer;
