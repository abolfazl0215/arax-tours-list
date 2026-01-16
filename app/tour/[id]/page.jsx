"use client";

import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import useTourStore from "@/app/store/tourStore";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function TourDetail() {
  const params = useParams();
  const router = useRouter();
  const tours = useTourStore((state) => state.tours);

  const tour = tours.find((t) => t.id === parseInt(params.id));

  if (!tour) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            Tour not found
          </h1>
          <button
            onClick={() => router.push("/")}
            className="px-6 py-2.5 rounded-full bg-[#000D05] text-white font-medium hover:bg-opacity-90 transition-all duration-300">
            Back to Tours
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-[#000D05] shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-white drop-shadow-md">
            Araks Tours
          </h1>
          <button
            onClick={() => router.push("/")}
            className="px-6 py-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white font-medium backdrop-blur-sm transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer">
            Back
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10">
        {/* Image Carousel */}
        <div className="mb-10">
          <Swiper
            modules={[Navigation, Pagination]}
            navigation
            pagination={{ clickable: true }}
            className="rounded-2xl overflow-hidden shadow-2xl"
            style={{
              "--swiper-pagination-color": "#000D05",
              "--swiper-navigation-color": "#ffffff",
            }}>
            {tour.images.map((image, index) => (
              <SwiperSlide key={index}>
                <div className="relative h-96 bg-gray-200">
                  <Image
                    src={image}
                    alt={`${tour.title} - ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Tour Details */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Content */}
          <div className="lg:col-span-2">
            {/* Title and Price */}
            <div className="bg-white rounded-2xl p-8 shadow-md mb-6">
              <h1 className="text-4xl font-bold text-gray-800 mb-4">
                {tour.title}
              </h1>
              <p className="text-gray-600 text-lg mb-6">
                {tour.description}
              </p>

              {/* Quick Info */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4">
                  <p className="text-sm text-gray-600 font-medium">
                    Duration
                  </p>
                  <p className="text-xl font-bold text-[#000D05]">
                    {tour.duration}
                  </p>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4">
                  <p className="text-sm text-gray-600 font-medium">
                    Price
                  </p>
                  <p className="text-xl font-bold text-[#000D05]">
                    {tour.price}
                  </p>
                </div>
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4">
                  <p className="text-sm text-gray-600 font-medium">
                    Group
                  </p>
                  <p className="text-xl font-bold text-[#000D05]">
                    {tour.groupSize}
                  </p>
                </div>
              </div>
            </div>

            {/* Included */}
            <div className="bg-white rounded-2xl p-8 shadow-md mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                <span className="text-green-500 mr-3">✓</span> What's
                Included
              </h2>
              <ul className="space-y-3">
                {tour.included.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-green-500 font-bold mr-3 mt-1">
                      •
                    </span>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Options */}
            <div className="bg-white rounded-2xl p-8 shadow-md">
              <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                <span className="text-blue-500 mr-3">+</span>{" "}
                Available Options
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {tour.options.map((option, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border-l-4 border-blue-500">
                    <p className="text-gray-800 font-medium">
                      {option}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div>
            <div className="bg-white rounded-2xl p-6 shadow-md sticky top-24">
              <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white mb-6">
                <p className="text-sm opacity-90 mb-2">
                  Price per person
                </p>
                <p className="text-4xl font-bold">{tour.price}</p>
              </div>

              {/* Contact Info */}
              <div className="mt-8 pt-8 border-t-2 border-gray-200">
                <h3 className="font-bold text-gray-800 mb-4">
                  Questions?
                </h3>
                <div className="space-y-3 text-sm text-gray-600">
                  <p>📧 info@araksgroup.com</p>
                  <p>📞(tel / whatsapp) +374 77733776</p>
                  <p>💬 24/7 Support Available</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
