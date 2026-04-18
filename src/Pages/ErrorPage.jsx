import React from "react";
import { Link } from "react-router";

const ErrorPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-6">
      <div className="text-center bg-white p-10 rounded-2xl shadow-lg max-w-lg">
        <h1 className="text-5xl font-bold text-red-500 mb-4">404</h1>
        <h2 className="text-2xl font-bold text-slate-800 mb-3">
          Page Not Found
        </h2>
        <p className="text-slate-600 mb-6">
          Sorry, the page you are looking for does not exist.
        </p>
        <Link
          to="/"
          className="btn bg-indigo-600 text-white border-none hover:bg-indigo-700"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default ErrorPage;