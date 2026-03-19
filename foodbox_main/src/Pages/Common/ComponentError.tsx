import React from "react";
import { Link } from "react-router-dom";

const ComponentError: React.FC = () => (
  <>
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 text-center px-4">
      <div className="text-[100px] font-bold text-yellow-500 mb-4">⚠️</div>
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
        Something went wrong
      </h2>
      <p className="text-gray-600 mb-8">
        Looks like the server is down.
        <br />
        Please try refreshing the page or return to the dashboard.
      </p>
      <Link
        style={{ backgroundColor: "#e52b34" }}
        to="/"
        className="text-white py-3 px-8 rounded-lg font-bold text-lg shadow-md transition duration-300"
      >
        Back to Home
      </Link>
    </div>
  </>
);

export default ComponentError;
