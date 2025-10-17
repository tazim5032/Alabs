import { useNavigate, useRouteError } from "react-router-dom";
import { Home, BookOpen, Search, RefreshCcw, AlertCircle } from "lucide-react";

export default function ErrorPage() {
  const navigate = useNavigate();
  const error = useRouteError();
  
  const isNotFound = error?.status === 404;

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-indigo-50 flex items-center justify-center px-4">
      <div className="max-w-2xl w-full text-center">
        {/* Animated Book Icon */}
        <div className="relative mb-8">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-32 h-32 bg-gradient-to-br from-sky-400 to-indigo-600 rounded-full blur-3xl opacity-30 animate-pulse"></div>
          </div>
          <div className="relative inline-flex items-center justify-center">
            <div className="bg-white p-8 rounded-3xl shadow-2xl border-4 border-sky-100">
              {isNotFound ? (
                <div className="relative">
                  <BookOpen className="w-20 h-20 text-gray-300" strokeWidth={1.5} />
                  <div className="absolute -top-2 -right-2 bg-red-500 rounded-full p-2">
                    <AlertCircle className="w-6 h-6 text-white" />
                  </div>
                </div>
              ) : (
                <BookOpen className="w-20 h-20 text-sky-500 animate-bounce" strokeWidth={1.5} />
              )}
            </div>
          </div>
        </div>

        {/* Error Code */}
        <div className="mb-6">
          <h1 className="text-8xl sm:text-9xl font-black text-transparent bg-gradient-to-r from-sky-400 via-indigo-500 to-purple-600 bg-clip-text mb-4">
            {isNotFound ? "404" : "Oops!"}
          </h1>
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-1 w-12 bg-gradient-to-r from-sky-400 to-indigo-500 rounded-full"></div>
            <div className="h-1 w-8 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full"></div>
            <div className="h-1 w-4 bg-gradient-to-r from-purple-600 to-pink-500 rounded-full"></div>
          </div>
        </div>

        {/* Error Message */}
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
            {isNotFound ? "Page Not Found" : "Something Went Wrong"}
          </h2>
          <p className="text-gray-600 text-lg mb-2">
            {isNotFound 
              ? "The page you're looking for seems to have wandered off into another chapter."
              : "We've encountered an unexpected plot twist in your reading journey."}
          </p>
          <p className="text-gray-500 text-sm">
            {error?.statusText || error?.message || "An unexpected error occurred"}
          </p>
        </div>

        {/* Suggestions Box */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center justify-center gap-2">
            <Search className="w-5 h-5 text-sky-500" />
            Try These Instead:
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              onClick={() => navigate("/")}
              className="group bg-gradient-to-br from-sky-50 to-indigo-50 hover:from-sky-100 hover:to-indigo-100 p-4 rounded-xl transition-all duration-300 hover:shadow-lg border border-sky-100"
            >
              <Home className="w-6 h-6 text-sky-600 mx-auto mb-2 group-hover:scale-110 transition-transform" />
              <p className="text-sm font-semibold text-gray-900">Home</p>
              <p className="text-xs text-gray-500">Back to start</p>
            </button>

            <button
              onClick={() => navigate("/trending")}
              className="group bg-gradient-to-br from-purple-50 to-pink-50 hover:from-purple-100 hover:to-pink-100 p-4 rounded-xl transition-all duration-300 hover:shadow-lg border border-purple-100"
            >
              <BookOpen className="w-6 h-6 text-purple-600 mx-auto mb-2 group-hover:scale-110 transition-transform" />
              <p className="text-sm font-semibold text-gray-900">Trending</p>
              <p className="text-xs text-gray-500">Popular reviews</p>
            </button>

            <button
              onClick={() => window.location.reload()}
              className="group bg-gradient-to-br from-orange-50 to-red-50 hover:from-orange-100 hover:to-red-100 p-4 rounded-xl transition-all duration-300 hover:shadow-lg border border-orange-100"
            >
              <RefreshCcw className="w-6 h-6 text-orange-600 mx-auto mb-2 group-hover:rotate-180 transition-transform duration-500" />
              <p className="text-sm font-semibold text-gray-900">Refresh</p>
              <p className="text-xs text-gray-500">Try again</p>
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => navigate("/")}
            className="group px-8 py-4 bg-gradient-to-r from-sky-500 to-indigo-600 text-white font-semibold rounded-full shadow-xl hover:shadow-2xl hover:from-sky-600 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105"
          >
            <span className="flex items-center justify-center gap-2">
              <Home className="w-5 h-5 group-hover:scale-110 transition-transform" />
              Return to Home
            </span>
          </button>

          <button
            onClick={() => navigate(-1)}
            className="px-8 py-4 bg-white text-gray-700 font-semibold rounded-full shadow-lg hover:shadow-xl border-2 border-gray-200 hover:border-sky-300 transition-all duration-300 transform hover:scale-105"
          >
            Go Back
          </button>
        </div>

        {/* Help Text */}
        <p className="mt-8 text-sm text-gray-500">
          Need help? Contact us at{" "}
          <a
            href="mailto:support@bookwormdiary.com"
            className="text-sky-600 hover:text-sky-700 font-semibold underline"
          >
            support@bookwormdiary.com
          </a>
        </p>

        {/* Floating Books Animation */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute opacity-5"
              style={{
                left: `${(i * 20) + 10}%`,
                top: `${Math.random() * 80}%`,
                animation: `float ${5 + i}s ease-in-out infinite`,
                animationDelay: `${i * 0.5}s`
              }}
            >
              <BookOpen className="w-16 h-16 text-gray-400" />
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(5deg);
          }
        }
      `}</style>
    </div>
  );
}