'use client';

import Image from 'next/image';
import React, { useState } from 'react';

type ImageZoomProps = {
  src: string;
  alt: string;
  zoom?: number;
};

export default function ImageZoom({ src, alt, zoom = 2 }: ImageZoomProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setMousePosition({ x, y });
    setIsHovering(true);
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
  };

  return (
    <div
      className="relative w-full aspect-[3/4] overflow-hidden rounded-lg shadow-lg group"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover transition-transform duration-300 ease-in-out group-hover:opacity-0"
        sizes="(max-width: 768px) 100vw, 50vw"
        priority
      />
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300 ease-in-out"
        style={{
          backgroundImage: `url(${src})`,
          backgroundPosition: `${mousePosition.x}% ${mousePosition.y}%`,
          backgroundSize: `${zoom * 100}%`,
          opacity: isHovering ? 1 : 0,
        }}
      />
    </div>
  );
}