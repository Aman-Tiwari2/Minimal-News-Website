// src/components/ImageWithFallback.jsx
"use client";

import React, { useState } from "react";

export default function ImageWithFallback({ src, alt = "", className = "", fallback }) {
  const [currentSrc, setCurrentSrc] = useState(src || fallback);

  return (
    <img
      src={currentSrc}
      alt={alt}
      className={className}
      onError={() => {
        if (fallback && currentSrc !== fallback) setCurrentSrc(fallback);
      }}
    />
  );
}
