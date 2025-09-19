"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Search, ArrowRight, Filter } from "lucide-react"
import Navbar from "@/components/navbar"

const categories = ["All", "Destination", "Traditional", "Pre-Wedding", "Cinematic", "Same-Day Edit"]

const films = [
  {
    id: 1,
    title: "Sanaya & Aamir",
    location: "Bahrain",
    date: "November 2023",
    category: "Destination",
    thumbnail: "/images/slide-1.jpg",
  },
  {
    id: 2,
    title: "Riya & Arjun",
    location: "Mumbai",
    date: "October 2023",
    category: "Traditional",
    thumbnail: "/images/slide-2.jpg",
  },
  {
    id: 3,
    title: "Meera & Vikram",
    location: "Udaipur",
    date: "December 2023",
    category: "Cinematic",
    thumbnail: "/images/slide-3.jpg",
  },
  // Add more films as needed
]

export default function FilmsPage() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [filteredFilms, setFilteredFilms] = useState(films)

  useEffect(() => {
    if (activeCategory === "All") {
      setFilteredFilms(films)
    } else {
      setFilteredFilms(films.filter((film) => film.category === activeCategory))
    }
  }, [activeCategory])

  return (
    <main className="min-h-screen bg-black text-white pl-20">
      <div className="fixed top-0 left-0 w-full z-50 px-6 py-2 flex justify-between items-center bg-black/80 backdrop-blur-md">
        <div className="w-40">
          <Image src="/images/logo.png" alt="WedZio" width={160} height={80} className="object-contain" />
        </div>

        <div className="flex items-center gap-4">
          <div className="relative bg-[#1a1a1a] rounded-full px-4 py-2 flex items-center w-[300px] transition-all duration-300 hover:bg-[#2a2a2a]">
            <Search className="w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search a film here..."
              className="bg-transparent border-none outline-none px-3 w-full text-sm"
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
          <h1 className="text-4xl font-light mb-2">Our Films</h1>
          <p className="text-gray-400 mb-12 max-w-2xl">
            Explore our collection of cinematic wedding films, each telling a unique love story captured with passion
            and artistry.
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-12">
            <div className="flex items-center gap-2 mr-4">
              <Filter className="w-4 h-4" />
              <span className="text-sm">Filter:</span>
            </div>

            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-sm transition-all duration-300 ${
                  activeCategory === category ? "bg-white text-black" : "bg-[#1a1a1a] text-white hover:bg-[#2a2a2a]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredFilms.map((film, index) => (
              <motion.div
                key={film.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group relative overflow-hidden rounded-lg aspect-video cursor-pointer"
              >
                <Image
                  src={film.thumbnail || "/placeholder.svg"}
                  alt={film.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 p-6 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <h3 className="text-xl font-medium mb-2">{film.title}</h3>
                  <p className="text-sm text-gray-300">
                    {film.location} • {film.date}
                  </p>
                </div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="black">
                      <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <footer className="py-16 px-10 bg-black border-t border-gray-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <Image src="/images/logo.png" alt="WedZio" width={160} height={80} className="object-contain mb-6" />
            <p className="text-gray-400 text-sm mb-6">
              Crafting cinematic wedding films that tell your unique love story.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-[#111] flex items-center justify-center hover:bg-gray-800 transition-colors duration-300"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-[#111] flex items-center justify-center hover:bg-gray-800 transition-colors duration-300"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-[#111] flex items-center justify-center hover:bg-gray-800 transition-colors duration-300"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-medium mb-6">Quick Links</h3>
            <ul className="space-y-4">
              <li>
                <Link href="/" className="text-gray-400 hover:text-white transition-colors duration-300">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/films" className="text-gray-400 hover:text-white transition-colors duration-300">
                  Films
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-400 hover:text-white transition-colors duration-300">
                  About
                </Link>
              </li>
              <li>
                <Link href="/crew" className="text-gray-400 hover:text-white transition-colors duration-300">
                  Crew
                </Link>
              </li>
              <li>
                <Link href="/workshop" className="text-gray-400 hover:text-white transition-colors duration-300">
                  Workshop
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-medium mb-6">Contact</h3>
            <ul className="space-y-4">
              <li className="text-gray-400">Mumbai, India</li>
              <li className="text-gray-400">info@wedzio.com</li>
              <li className="text-gray-400">+91 98765 43210</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-medium mb-6">Subscribe</h3>
            <p className="text-gray-400 text-sm mb-4">
              Subscribe to our newsletter to get updates on our latest work and offers.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="bg-[#111] border border-gray-800 rounded-l-full px-4 py-2 w-full outline-none focus:border-gray-600"
              />
              <button className="bg-red-500 rounded-r-full px-4 hover:bg-red-600 transition-colors duration-300">
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} WedZio. All rights reserved.
        </div>
      </footer>
    </main>
  )
}

