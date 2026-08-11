import React from "react";

export default function FoodCard({ data }) {
  return (
    <article
      className="
        w-xs flex-shrink-0 overflow-hidden rounded-2xl 
        bg-gradient-to-b from-blue-900/40 to-gray-900
        shadow-lg border border-blue-800/40
        hover:shadow-blue-600/40 hover:border-blue-500
        hover:-translate-y-1 transition-all duration-300

        flex flex-col   /* Make internal layout consistent */
        h-[300px]       /* FIXED total height */
      "
    >
      {/* Top Image */}
      <div className="relative h-40 w-full overflow-hidden rounded-t-2xl">
        <img
          alt={data.foodName}
          src={data.image}
          className="
            h-full w-full object-cover 
            transition-transform duration-500
            group-hover:scale-110
          "
        />
        <div className="
          absolute inset-0 bg-gradient-to-t 
          from-black/40 via-black/10 to-transparent
        "></div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow">
        <h3
          className="
            text-lg font-semibold text-white 
            group-hover:text-blue-400 transition-colors
          "
        >
          {data.foodName}
        </h3>

        {/* Description with fixed height */}
        <p className="mt-2 text-sm text-gray-300 line-clamp-3 flex-grow">
          {data.description}
        </p>

        {/* Button Slot (so everything aligns) */}
        <div className="mt-3">
          {/* You will insert the Read More button outside */}
        </div>
      </div>

      {/* Glow Border */}
      <div
        className="
          absolute inset-0 rounded-2xl pointer-events-none 
          opacity-0 group-hover:opacity-100 
          transition-opacity duration-500
          shadow-[0_0_20px_2px_rgba(0,128,255,0.4)]
        "
      ></div>
    </article>
  );
}
