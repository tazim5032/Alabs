import { useState } from "react";
import { BookOpen, User, FileText, Star, Upload, Video, Image as ImageIcon, X } from "lucide-react";

export default function AddReview() {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [coverImage, setCoverImage] = useState(null);
  const [videoLink, setVideoLink] = useState("");
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    genre: "",
    review: "",
  });

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCoverImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ ...formData, rating, coverImage, videoLink });
    // Add your submit logic here
  };

  const genres = [
    "Fiction",
    "Non-Fiction",
    "Mystery",
    "Romance",
    "Sci-Fi",
    "Fantasy",
    "Biography",
    "History",
    "Self-Help",
    "Poetry",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-indigo-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-sky-400 to-indigo-500 rounded-2xl shadow-lg mb-4">
            <BookOpen className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
            Write a Book Review
          </h2>
          <p className="text-gray-600">Share your thoughts and earn points!</p>
        </div>

        {/* Main Form Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
            {/* Book Cover Upload */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                <ImageIcon className="w-4 h-4 inline mr-2" />
                Book Cover Image
              </label>
              <div className="flex flex-col sm:flex-row gap-4 items-start">
                {coverImage ? (
                  <div className="relative w-32 h-40 rounded-lg overflow-hidden shadow-md group">
                    <img
                      src={coverImage}
                      alt="Book cover"
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => setCoverImage(null)}
                      className="absolute top-2 right-2 bg-red-500 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-red-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <label className="w-32 h-40 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-sky-400 hover:bg-sky-50 transition-all duration-200">
                    <Upload className="w-8 h-8 text-gray-400 mb-2" />
                    <span className="text-xs text-gray-500 text-center px-2">
                      Upload Cover
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                )}
                <div className="flex-1 text-sm text-gray-600">
                  <p className="mb-1">📸 Upload a book cover image</p>
                  <p className="text-xs text-gray-500">
                    Recommended: 300x400px, JPG or PNG
                  </p>
                </div>
              </div>
            </div>

            {/* Book Title */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <BookOpen className="w-4 h-4 inline mr-2" />
                Book Title
              </label>
              <input
                type="text"
                placeholder="Enter book title"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                className="w-full border-2 border-gray-200 p-3 rounded-lg focus:ring-2 focus:ring-sky-400 focus:border-transparent outline-none transition-all duration-200 hover:border-gray-300"
                required
              />
            </div>

            {/* Author Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <User className="w-4 h-4 inline mr-2" />
                Author Name
              </label>
              <input
                type="text"
                placeholder="Enter author name"
                value={formData.author}
                onChange={(e) =>
                  setFormData({ ...formData, author: e.target.value })
                }
                className="w-full border-2 border-gray-200 p-3 rounded-lg focus:ring-2 focus:ring-sky-400 focus:border-transparent outline-none transition-all duration-200 hover:border-gray-300"
                required
              />
            </div>

            {/* Genre */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                📚 Genre
              </label>
              <select
                value={formData.genre}
                onChange={(e) =>
                  setFormData({ ...formData, genre: e.target.value })
                }
                className="w-full border-2 border-gray-200 p-3 rounded-lg focus:ring-2 focus:ring-sky-400 focus:border-transparent outline-none transition-all duration-200 hover:border-gray-300 bg-white"
                required
              >
                <option value="">Select a genre</option>
                {genres.map((genre) => (
                  <option key={genre} value={genre}>
                    {genre}
                  </option>
                ))}
              </select>
            </div>

            {/* Rating */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                ⭐ Your Rating
              </label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="transition-all duration-200 hover:scale-110"
                  >
                    <Star
                      className={`w-8 h-8 sm:w-10 sm:h-10 ${
                        star <= (hoverRating || rating)
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300"
                      } transition-colors duration-200`}
                    />
                  </button>
                ))}
                {rating > 0 && (
                  <span className="ml-2 text-sm font-medium text-gray-600 self-center">
                    {rating}/5
                  </span>
                )}
              </div>
            </div>

            {/* Review Text */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <FileText className="w-4 h-4 inline mr-2" />
                Your Review
              </label>
              <textarea
                placeholder="Share your thoughts about this book... What did you love? What could be better?"
                rows="6"
                value={formData.review}
                onChange={(e) =>
                  setFormData({ ...formData, review: e.target.value })
                }
                className="w-full border-2 border-gray-200 p-3 rounded-lg focus:ring-2 focus:ring-sky-400 focus:border-transparent outline-none transition-all duration-200 hover:border-gray-300 resize-none"
                required
              />
              <p className="text-xs text-gray-500 mt-1">
                Minimum 50 characters
              </p>
            </div>

            {/* Video Review Link (Optional) */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <Video className="w-4 h-4 inline mr-2" />
                Video Review (Optional)
              </label>
              <input
                type="url"
                placeholder="Paste YouTube link (optional)"
                value={videoLink}
                onChange={(e) => setVideoLink(e.target.value)}
                className="w-full border-2 border-gray-200 p-3 rounded-lg focus:ring-2 focus:ring-sky-400 focus:border-transparent outline-none transition-all duration-200 hover:border-gray-300"
              />
              <p className="text-xs text-gray-500 mt-1">
                🎥 Add a video review to earn +10 bonus points!
              </p>
            </div>

            {/* Points Info Box */}
            <div className="bg-gradient-to-r from-sky-50 to-indigo-50 border border-sky-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-gray-800 mb-2">
                💰 Earn Points:
              </h3>
              <ul className="text-xs text-gray-600 space-y-1">
                <li>✅ New book review: +5 points</li>
                <li>🎥 With video: +10 points</li>
                <li>📸 With cover image: +3 points</li>
                <li>❤️ Each like received: +2 points</li>
              </ul>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-sky-500 to-indigo-600 text-white py-4 rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl hover:from-sky-600 hover:to-indigo-700 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Submit Review & Earn Points 🚀
            </button>
          </form>
        </div>

        {/* Tips Section */}
        <div className="mt-8 bg-white rounded-xl border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">
            💡 Tips for Great Reviews:
          </h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-start gap-2">
              <span className="text-sky-500 font-bold">•</span>
              <span>Be honest and specific about what you liked or didn't like</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-sky-500 font-bold">•</span>
              <span>Avoid spoilers or mark them clearly</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-sky-500 font-bold">•</span>
              <span>Share who might enjoy this book</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-sky-500 font-bold">•</span>
              <span>Quality reviews get more likes and help you rank up faster!</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}