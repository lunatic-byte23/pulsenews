import React from "react";

function EverythingCard({
  title,
  description,
  imgUrl,
  publishedAt,
  url,
  author,
  source,
}) {
  return (
    <div className="everything-card mt-10 p-5 rounded-lg shadow-lg bg-white">
      <h2 className="title font-bold text-xl mb-3">
        {title}
      </h2>

      <img
        src={
          imgUrl ||
          "https://via.placeholder.com/400x200?text=No+Image"
        }
        alt="news"
        className="everything-card-img w-full h-52 object-cover rounded-lg"
      />

      <p className="mt-4">
        {description
          ? description.substring(0, 180)
          : "No description available."}
      </p>

      <div className="mt-4 space-y-2">
        <p>
          <strong>Source:</strong>{" "}
          {source || "Unknown"}
        </p>

        <p>
          <strong>Author:</strong>{" "}
          {author || "Unknown"}
        </p>

        <p>
          <strong>Published:</strong>{" "}
          {publishedAt
            ? new Date(publishedAt).toLocaleString()
            : "Unknown"}
        </p>

        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          className="text-blue-600 underline"
        >
          Read Full Article
        </a>
      </div>
    </div>
  );
}

export default EverythingCard;