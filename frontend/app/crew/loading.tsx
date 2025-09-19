"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Search, ArrowRight } from "lucide-react";
import Navbar from "@/components/navbar";
import { CrewCardSkeleton, Skeleton } from "@/components/skeleton-loader";

export default function CrewLoading() {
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

      <div className="pt-24 px-10 pl-20 pb-20">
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

          <div className="bg-[#111] p-8 rounded-2xl mb-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <Skeleton className="h-6 w-48" />
                <div className="space-y-4">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                </div>
                <div className="space-y-4">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                </div>
              </div>
              <Skeleton className="h-[300px] w-full rounded-xl" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <CrewCardSkeleton key={item} />
            ))}
          </div>

          <div className="mt-20 bg-gradient-to-r from-[#111] to-[#222] p-12 rounded-2xl">
            <div className="text-center mb-12 space-y-4">
              <Skeleton className="h-6 w-64 mx-auto" />
              <Skeleton className="h-4 w-96 mx-auto" />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="text-center space-y-2">
                  <Skeleton className="h-8 w-16 mx-auto" />
                  <Skeleton className="h-4 w-20 mx-auto" />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 text-center">
            <div className="bg-[#111] p-8 rounded-2xl space-y-6">
              <Skeleton className="h-6 w-64 mx-auto" />
              <Skeleton className="h-4 w-96 mx-auto" />
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Skeleton className="h-10 w-32 rounded-full" />
                <Skeleton className="h-10 w-32 rounded-full" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
