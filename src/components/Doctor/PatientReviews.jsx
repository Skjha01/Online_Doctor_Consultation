import React from "react";

const reviews = [
  {
    id: 778,
    rating: 5,
    time: "2 months ago",
    text: `Dr. Mitchell was extremely thorough and actually listened to my concerns.
    The diagnostic approach she took finally provided answers after months of searching.`,
  },
  {
    id: 346,
    rating: 5,
    time: "2 months ago",
    text: `Dr. Mitchell was extremely thorough and actually listened to my concerns.
    The diagnostic approach she took finally provided answers after months of searching.`,
  },
];

const PatientReviews = () => {
  return (
    <div
      className="
        bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800
        border border-white/10 rounded-3xl p-6
        shadow-2xl backdrop-blur-xl
      "
    >
      <h2 className="text-2xl font-bold text-white mb-8">
        Patient Reviews
      </h2>

      <div className="space-y-8">
        {reviews.map((review, index) => (
          <div key={review.id}>
            <div className="flex items-center gap-3 mb-3">
              {/* Stars */}
              <div className="flex text-yellow-400 text-sm">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>

              <span className="font-medium text-slate-200 text-sm">
                Patient #{review.id}
              </span>

              <span className="text-xs text-slate-400">
                {review.time}
              </span>
            </div>

            <p className="text-slate-300 text-sm leading-relaxed italic">
              “{review.text}”
            </p>

            {/* Divider */}
            {index !== reviews.length - 1 && (
              <hr className="mt-8 border-white/10" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default PatientReviews;
