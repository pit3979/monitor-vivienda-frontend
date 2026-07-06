"use client";

import React from 'react';

export function Logo({ className }: { className?: string }) {
  return (
    <svg 
      width="40" 
      height="40" 
      viewBox="0 0 40 40" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={className}
    >
      {/* Escudo exterior */}
      <path 
        d="M20 2L5 8.5V20C5 29.5 11.5 35.5 20 38C28.5 35.5 35 29.5 35 20V8.5L20 2Z" 
        fill="currentColor"
      />
      {/* Contorno interior blanco */}
      <path 
        d="M20 5.5L8.5 10.5V19.5C8.5 27 12.5 31.5 20 34.5C27.5 31.5 31.5 27 31.5 19.5V10.5L20 5.5Z" 
        fill="white"
      />
      {/* La "M" estilizada */}
      <path 
        d="M13 15H17L20 20L23 15H27V28H24V19.5L20 25L16 19.5V28H13V15Z" 
        fill="currentColor"
      />
      {/* Punto central característico */}
      <circle cx="20" cy="21.5" r="1.8" fill="white" />
    </svg>
  );
}
