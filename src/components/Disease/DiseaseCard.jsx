import React from "react";

export default function DiseaseCard({ data }) {
  return (
    <article
      className="
        w-xs flex-shrink-0 overflow-hidden rounded-2xl 
        bg-gradient-to-b from-blue-900/40 to-gray-900
        shadow-lg border border-blue-800/40 h-[300px]

        hover:shadow-blue-600/40 hover:border-blue-500
        hover:-translate-y-1 transition-all duration-300
      "
    >
      <div className="relative">
        <img
          alt={data.diseaseName}
          src={data.image}
          className="h-44 w-full object-cover rounded-t-2xl"
        />

        <div className="absolute inset-0 bg-blue-900/20 backdrop-blur-[1px]"></div>
      </div>

      <div className="p-4">
        <h3
          className="
              text-lg font-bold text-blue-300 
              group-hover:text-blue-400 transition
            "
        >
          {data.diseaseName}
        </h3>

        <p className="mt-2 line-clamp-3 text-sm text-gray-300">
          {data.definition}
        </p>

      </div>
    </article>
  );
}
