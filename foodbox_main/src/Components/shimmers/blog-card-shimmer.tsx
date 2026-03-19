export default function BlogCardShimmer(){
    return (
    <div className="col-md-4 animate-pulse">
      <div className="blog-entry rounded overflow-hidden shadow-md bg-white">
        {/* Image shimmer */}
        <div className="block-20 h-56 w-full bg-gray-300 shimmer"></div>

        <div className="text px-4 pt-3 pb-4">
          {/* Meta info */}
          <div className="meta flex space-x-3 mb-3">
            <div className="h-3 w-20 bg-gray-300 rounded shimmer"></div>
            <div className="h-3 w-16 bg-gray-300 rounded shimmer"></div>
          </div>

          {/* Title */}
          <div className="heading h-5 w-3/4 bg-gray-300 rounded shimmer mb-3"></div>
          <div className="h-5 w-1/2 bg-gray-300 rounded shimmer mb-5"></div>

          {/* Read more + comment */}
          <div className="flex justify-between items-center">
            <div className="h-8 w-24 bg-gray-300 rounded shimmer"></div>
            <div className="h-4 w-8 bg-gray-300 rounded shimmer"></div>
          </div>
        </div>
      </div>
    </div>
    );
}