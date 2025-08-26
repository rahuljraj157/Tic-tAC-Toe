

import React, { useState, useEffect } from "react";

const ProductPage = () => {
  const [reviews, setReviews] = useState(() => {
    const saved = localStorage.getItem("reviews");
    return saved
      ? JSON.parse(saved)
      : [
          { name: "John", rating: 4, comment: "Great product!" },
          { name: "Alice", rating: 5, comment: "Loved the quality." },
        ];
  });

  const [showModal, setShowModal] = useState(false);
  const [newReview, setNewReview] = useState({ name: "", rating: "", comment: "" });
  const [selectedSize, setSelectedSize] = useState(null);

  useEffect(() => {
    if (reviews) {
      localStorage.setItem("reviews", JSON.stringify(reviews));
    }
  }, [reviews]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newReview.name && newReview.rating && newReview.comment) {
      setReviews([newReview, ...reviews]);
      setNewReview({ name: "", rating: "", comment: "" });
      setShowModal(false);
    }
  };

  const renderStars = (rating) => "★".repeat(rating) + "☆".repeat(5 - rating);
  const sizes = ["S", "M", "L", "XL", "XXL"];

  return (
    <div className="relative min-h-screen flex gap-8 p-8 font-sans pb-24">
      {/* Left - Product Image */}
      <div className="flex-1 relative">
        <img
          src="https://rukminim2.flixcart.com/image/850/1000/kgb5rbk0-0/shoe/7/p/c/657-canvasss-8-kraven-blue-original-imafwkq5stjphvha.jpeg?q=90&crop=false"
          alt="Product"
          className="w-full rounded-lg shadow-md"
        />

       
        <div className="mt-4 flex gap-4">
          <button className="flex-1 bg-yellow-500 text-white font-bold py-3 rounded-lg shadow-md hover:bg-yellow-600 transition">
            Add to Cart
          </button>
          <button className="flex-1 bg-yellow-600 text-white font-bold py-3 rounded-lg shadow-md hover:bg-yellow-700 transition">
            Buy Now
          </button>
        </div>
      </div>

    
      <div className="flex-1">
        <h2 className="text-2xl font-bold mb-2">SHOES-ITALIAN</h2>
        <p className="text-xl font-semibold text-green-600 mb-2">$29.99</p>

     
        <div className="border rounded-lg p-4 mb-4 bg-gray-50 shadow-md space-y-2">
          <div className="flex items-center gap-2">
            <span>🎁</span>
            <p className="text-gray-800">Combo Offer: Buy 2 get 5% off - <span className="text-blue-600 cursor-pointer">See all products T&C</span></p>
          </div>
          <div className="flex items-center gap-2">
            <span>💳</span>
            <p className="text-gray-800">EMI starting from ₹93/month - <span className="text-blue-600 cursor-pointer">View Plans</span></p>
          </div>
          <div className="flex items-center gap-2">
            <span>📍</span>
            <p className="text-gray-800">Deliver to Thrissur - 678104</p>
          </div>
          <div className="flex items-center gap-2">
            <span>🚚</span>
            <p className="text-gray-800">Delivery by 2 Sep, Tuesday? <span className="text-blue-600 cursor-pointer">View Details</span></p>
          </div>
        </div>

       
        <div className="mb-4">
          <h3 className="text-gray-600 mb-2">Sizes:</h3>
          <div className="flex gap-3">
            {sizes.map((size) => (
              <div
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`px-4 py-2 border rounded-lg cursor-pointer transition-colors
                  ${selectedSize === size ? "bg-blue-600 text-white border-blue-600" : "hover:bg-blue-500 hover:text-white border-gray-400"}`}
              >
                {size}
              </div>
            ))}
          </div>
        </div>

       
        <div>
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-lg font-semibold">Reviews</h3>
            <button
              onClick={() => setShowModal(true)}
              className="bg-blue-600 text-white px-4 py-1 rounded-md hover:bg-blue-700 transition"
            >
              Add Review
            </button>
          </div>
          <div className="border rounded-lg p-4 max-h-56 overflow-y-auto bg-gray-50 shadow-inner">
            {reviews.map((rev, index) => (
              <div key={index} className="border-b last:border-b-0 pb-2 mb-2 last:mb-0">
                <strong className="block">{rev.name}</strong>
                <div className="text-yellow-500">{renderStars(Number(rev.rating))}</div>
                <p className="text-gray-700">{rev.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

     
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/30 backdrop-blur-sm">
          <div className="relative bg-white p-6 rounded-xl shadow-2xl w-96">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
            >
              ✖
            </button>
            <h3 className="text-lg font-semibold mb-4">Add Review</h3>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="text"
                placeholder="Your name"
                value={newReview.name}
                onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                className="w-full border rounded-md p-2 focus:ring-2 focus:ring-blue-400"
              />
              <input
                type="number"
                placeholder="Rating (1-5)"
                value={newReview.rating}
                onChange={(e) => setNewReview({ ...newReview, rating: e.target.value })}
                className="w-full border rounded-md p-2 focus:ring-2 focus:ring-blue-400"
                min="1"
                max="5"
              />
              <textarea
                placeholder="Comment"
                value={newReview.comment}
                onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                className="w-full border rounded-md p-2 focus:ring-2 focus:ring-blue-400"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-1 border rounded-md hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductPage;

