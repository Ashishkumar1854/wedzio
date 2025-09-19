"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Search, ArrowRight } from "lucide-react";
import Navbar from "@/components/navbar";
import { Skeleton } from "@/components/skeleton-loader";

export default function EnquireLoading() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="fixed top-0 left-0 w-full z-50 px-6 py-4 flex justify-between items-center bg-black/80 backdrop-blur-md">
        <div className="w-40">
          <Image
            src="/images/logo.png"
            alt="WedZio"
            width={160}
            height={80}
            className="object-contain"
          />
        </div>

        <div className="flex items-center gap-4">
          <div className="relative bg-[#1a1a1a] rounded-full px-4 py-2 flex items-center w-[300px] transition-all duration-300 hover:bg-[#2a2a2a]">
            <Search className="w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search a film here..."
              className="bg-transparent border-none outline-none px-3 w-full text-sm"
              disabled
            />
            <button className="absolute right-1 top-1 bottom-1 bg-gray-800 rounded-full w-8 h-8 flex items-center justify-center">
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <Link
            href="/faqs"
            className="px-4 py-2 bg-black border border-gray-800 rounded-full text-sm hover:bg-gray-900 transition-all duration-300"
          >
            FAQs
          </Link>

          <Link
            href="/contact"
            className="px-4 py-2 bg-red-500 rounded-full text-sm hover:bg-red-600 transition-all duration-300 flex items-center gap-1"
          >
            Contact <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>

      <Navbar />

      <div className="pt-24 px-10 pl-20 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto"
        >
          <div className="text-center mb-12 space-y-4">
            <Skeleton className="h-12 w-80 mx-auto" />
            <Skeleton className="h-6 w-96 mx-auto" />
          </div>

          {/* Progress Bar Skeleton */}
          <div className="mb-12">
            <div className="flex items-center justify-center mb-4">
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className="flex items-center">
                  <Skeleton variant="circular" className="w-10 h-10" />
                  {step < 4 && <Skeleton className="w-16 h-1 mx-2" />}
                </div>
              ))}
            </div>
            <div className="text-center">
              <Skeleton className="h-4 w-20 mx-auto" />
            </div>
          </div>

          {/* Form Skeleton */}
          <div className="bg-[#111] p-8 rounded-2xl space-y-8">
            <div className="flex items-center gap-3">
              <Skeleton variant="circular" className="w-6 h-6" />
              <Skeleton className="h-6 w-48" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="space-y-2">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-12 w-full rounded-lg" />
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons Skeleton */}
          <div className="flex justify-between items-center pt-8">
            <Skeleton className="h-10 w-24 rounded-full" />
            <Skeleton className="h-10 w-20 rounded-full" />
          </div>
        </motion.div>
      </div>
    </main>
  );
}
