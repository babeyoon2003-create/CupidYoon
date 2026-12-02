"use client";

import React, { useState } from "react";
import { GiftPhoto } from "@/types/database";
import { Image as ImageIcon, Heart, ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

interface PhotoBookProps {
  photos: GiftPhoto[];
  title?: string;
}

export default function PhotoBook({
  photos = [],
  title = "အမှတ်တရ ဓာတ်ပုံများ 📸",
}: PhotoBookProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [likedMap, setLikedMap] = useState<Record<string, boolean>>({});
  const [zoomPhoto, setZoomPhoto] = useState<GiftPhoto | null>(null);

  if (!photos || photos.length === 0) return null;

  const currentPhoto = photos[currentIdx];

  const handleNext = () => {
    setCurrentIdx((prev) => (prev + 1) % photos.length);
  };

  const handlePrev = () => {
    setCurrentIdx((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const toggleLike = (id: string) => {
    setLikedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="w-full max-w-sm mx-auto p-3 flex flex-col items-center select-none">
      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#9E334B]/10 text-[#9E334B] text-xs font-semibold mb-2">
        <ImageIcon className="w-3.5 h-3.5" />
        <span>မှန်သား Polaroid အယ်လ်ဘမ်</span>
      </div>
      <h3 className="text-lg font-bold text-[#3A2324] mb-4 text-center">
        {title}
      </h3>

      {/* Floating Frosted-Glass Polaroid Frame */}
      <div className="relative w-full diorama-glass rounded-[1.8rem] p-4 transition-all duration-300 animate-float-gentle">
        {/* Glossy Photo Container */}
        <div className="relative w-full aspect-square rounded-[1.2rem] overflow-hidden bg-white/60 shadow-inner group border border-white">
          <img
            src={currentPhoto.url}
            alt={currentPhoto.caption || "Memory photo"}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          <button
            onClick={() => setZoomPhoto(currentPhoto)}
            className="absolute top-3 right-3 p-2 rounded-full bg-white/75 hover:bg-white text-[#3A2324] backdrop-blur-md shadow transition"
            title="ပုံအကြီးချဲ့ကြည့်မည်"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => toggleLike(currentPhoto.id)}
            className="absolute bottom-3 right-3 p-2 rounded-full bg-white/75 hover:bg-white text-[#9E334B] backdrop-blur-md shadow transition active:scale-125"
          >
            <Heart
              className={`w-4 h-4 ${
                likedMap[currentPhoto.id]
                  ? "fill-[#9E334B] text-[#9E334B] animate-bounce"
                  : "text-[#9E334B]"
              }`}
            />
          </button>
        </div>

        {/* Polaroid Caption */}
        <div className="pt-3 pb-1 text-center">
          {currentPhoto.date && (
            <span className="text-[10px] text-[#9E334B] font-semibold block mb-0.5">
              {currentPhoto.date}
            </span>
          )}
          <p className="text-sm font-medium text-[#3A2324] min-h-[22px]">
            {currentPhoto.caption || "နှစ်ယောက်အတူ အမှတ်တရလေး 🤍"}
          </p>
          <span className="text-[10px] text-[#8E6F73] font-mono mt-1 block">
            ဓာတ်ပုံ {currentIdx + 1} / {photos.length}
          </span>
        </div>

        {/* Navigation Arrows */}
        {photos.length > 1 && (
          <div className="flex justify-between items-center mt-2 pt-2 border-t border-white/60">
            <button
              onClick={handlePrev}
              className="p-1.5 rounded-full hover:bg-white/70 text-[#5C3D42] transition cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-1.5">
              {photos.map((_, idx) => (
                <div
                  key={idx}
                  onClick={() => setCurrentIdx(idx)}
                  className={`h-1.5 rounded-full cursor-pointer transition-all ${
                    idx === currentIdx ? "w-4 bg-[#9E334B]" : "w-1.5 bg-[#D8C5C8]"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={handleNext}
              className="p-1.5 rounded-full hover:bg-white/70 text-[#5C3D42] transition cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {zoomPhoto && (
        <div
          onClick={() => setZoomPhoto(null)}
          className="fixed inset-0 z-50 bg-[#3A2324]/85 backdrop-blur-md flex flex-col items-center justify-center p-4 animate-in fade-in"
        >
          <button
            onClick={() => setZoomPhoto(null)}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/20 text-white hover:bg-white/40 transition"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={zoomPhoto.url}
            alt="Zoomed memory"
            className="max-w-full max-h-[80vh] rounded-2xl object-contain shadow-2xl border-2 border-white/40"
          />
          {zoomPhoto.caption && (
            <p className="text-white text-sm mt-3 text-center">
              {zoomPhoto.caption}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
