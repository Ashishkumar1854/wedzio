"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Search, ArrowRight } from "lucide-react";
import Navbar from "@/components/navbar";
import { Skeleton } from "@/components/skeleton-loader";

export default function ContactLoading() {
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
            href="/enquire"
            className="px-4 py-2 bg-red-500 rounded-full text-sm hover:bg-red-600 transition-all duration-300 flex items-center gap-1"
          >
            Enquire <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>

      <Navbar />

      <div className="pt-24 px-10 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto"
        >
          <div className="text-center mb-16 space-y-4">
            <Skeleton className="h-12 w-64 mx-auto" />
            <Skeleton className="h-6 w-96 mx-auto" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form Skeleton */}
            <div className="bg-[#111] p-8 rounded-2xl space-y-6">
              <Skeleton className="h-6 w-48" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-12 w-full rounded-lg" />
                </div>
                <div className="space-y-2">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-12 w-full rounded-lg" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-12 w-full rounded-lg" />
                </div>
                <div className="space-y-2">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-12 w-full rounded-lg" />
                </div>
              </div>

              <div className="space-y-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-12 w-full rounded-lg" />
              </div>

              <div className="space-y-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-32 w-full rounded-lg" />
              </div>

              <Skeleton className="h-12 w-full rounded-lg" />
            </div>

            {/* Contact Information Skeleton */}
            <div className="space-y-8">
              <div className="space-y-6">
                <Skeleton className="h-6 w-48" />

                {[1, 2, 3, 4].map((item) => (
                  <div key={item} className="flex items-start gap-4">
                    <Skeleton
                      variant="circular"
                      className="w-12 h-12 flex-shrink-0"
                    />
                    <div className="space-y-2 flex-1">
                      <Skeleton className="h-4 w-24" />
                      <Skeleton className="h-3 w-32" />
                      <Skeleton className="h-3 w-28" />
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-[#111] p-6 rounded-2xl space-y-4">
                <Skeleton className="h-5 w-24" />
                <div className="flex gap-4">
                  {[1, 2, 3].map((item) => (
                    <Skeleton
                      key={item}
                      variant="circular"
                      className="w-12 h-12"
                    />
                  ))}
                </div>
              </div>

              <div className="bg-[#111] p-6 rounded-2xl space-y-4">
                <Skeleton className="h-5 w-32" />
                <Skeleton className="h-4 w-full" />
                <div className="flex items-center gap-2">
                  <Skeleton variant="circular" className="w-2 h-2" />
                  <Skeleton className="h-4 w-48" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
