import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, HelpCircle, Grid3x3 } from 'lucide-react';

const ImageCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [images, setImages] = useState([
    { id: 1, url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500' },
    { id: 2, url: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=500' },
    { id: 3, url: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=500' },
    { id: 4, url: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=500' },
    { id: 5, url: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=500' },
    { id: 6, url: 'https://images.unsplash.com/photo-1511884642898-4c92249e20b6?w=500' },
    { id: 7, url: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=500' },
    { id: 8, url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500' },
    { id: 9, url: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=500' }
  ]);

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    
    files.forEach((file) => {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const newImage = {
            id: Date.now() + Math.random(),
            url: event.target.result
          };
          setImages((prev) => [...prev, newImage]);
        };
        reader.readAsDataURL(file);
      }
    });
    
    e.target.value = '';
  };

  const itemsPerPage = 3;
  const maxIndex = Math.max(0, images.length - itemsPerPage);

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(0, prev - itemsPerPage));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(maxIndex, prev + itemsPerPage));
  };

  const visibleImages = images.slice(currentIndex, currentIndex + itemsPerPage);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 flex items-center justify-center p-8">
      <div className="w-full max-w-4xl">
        {/* Main Container with rounded corners and dark background */}
        <div className="bg-slate-800 rounded-3xl shadow-2xl p-8">
          
          {/* Top Bar */}
          <div className="flex items-center justify-between mb-8">
            {/* Left side - Help icon */}
            <button className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center hover:bg-slate-600 transition-all duration-300">
              <HelpCircle className="w-5 h-5 text-gray-400" />
            </button>

            {/* Center - Gallery Title */}
            <div className="flex-1 flex justify-center">
              <div className="bg-black rounded-full px-8 py-3">
                <h1 className="text-white text-xl font-semibold">Gallery</h1>
              </div>
            </div>

            {/* Right side - Add Image and Navigation */}
            <div className="flex items-center gap-3">
              <label className="px-5 py-2.5 bg-slate-700 text-white rounded-full cursor-pointer hover:bg-slate-600 transition-all duration-300 flex items-center gap-2 text-sm font-medium">
                <Plus className="w-4 h-4" />
                ADD IMAGE
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>

              <button
                onClick={handlePrev}
                disabled={currentIndex === 0}
                className={`w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 ${
                  currentIndex === 0
                    ? 'bg-slate-700 opacity-40 cursor-not-allowed'
                    : 'bg-slate-700 hover:bg-slate-600'
                }`}
              >
                <ChevronLeft className="w-5 h-5 text-white" />
              </button>

              <button
                onClick={handleNext}
                disabled={currentIndex >= maxIndex}
                className={`w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 ${
                  currentIndex >= maxIndex
                    ? 'bg-slate-700 opacity-40 cursor-not-allowed'
                    : 'bg-slate-700 hover:bg-slate-600'
                }`}
              >
                <ChevronRight className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>

          {/* Images Grid */}
          <div className="flex gap-5">
            {/* Grid Icon */}
            <div className="flex items-center">
              <button className="w-10 h-10 rounded-lg bg-slate-700 flex items-center justify-center hover:bg-slate-600 transition-all duration-300">
                <Grid3x3 className="w-5 h-5 text-gray-400" />
              </button>
            </div>

            {/* Images Row */}
            <div className="flex-1 grid grid-cols-3 gap-5">
              {visibleImages.map((image) => (
                <div
                  key={image.id}
                  className="relative rounded-2xl overflow-hidden shadow-lg cursor-pointer transform hover:scale-105 transition-all duration-300"
                  style={{ aspectRatio: '3/4' }}
                >
                  <img
                    src={image.url}
                    alt="Gallery"
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                  />
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ImageCarousel;