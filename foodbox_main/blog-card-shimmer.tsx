import React from 'react';

const BlogCardShimmer: React.FC = () => {
  return (
    // The main container for the shimmer card
    // Note: The Tailwind grid system will handle the 1/3 width in the parent component
    <div className="p-4 md:w-1/3"> 
      <div className="h-full border-2 border-gray-200 rounded-lg overflow-hidden bg-white shadow-lg">
        
        {/* Image Placeholder with pulse animation */}
        <div className="lg:h-48 md:h-36 w-full bg-gray-300 animate-pulse"></div>
        
        <div className="p-6">
          
          {/* Category/Tag Placeholder */}
          <div className="h-4 bg-gray-300 rounded w-1/4 mb-2 animate-pulse"></div>
          
          {/* Title Placeholder */}
          <div className="h-6 bg-gray-400 rounded w-2/3 mb-4 animate-pulse"></div>
          
          {/* Content Line 1 */}
          <div className="h-3 bg-gray-300 rounded w-full mb-2 animate-pulse"></div>
          
          {/* Content Line 2 */}
          <div className="h-3 bg-gray-300 rounded w-5/6 mb-4 animate-pulse"></div>
          
          {/* Footer/Meta Placeholder (Author/Date) */}
          <div className="flex items-center flex-wrap mt-4">
            <div className="h-4 w-20 bg-gray-300 rounded animate-pulse"></div>
            <div className="h-4 w-12 bg-gray-300 rounded animate-pulse ml-auto"></div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default BlogCardShimmer;
