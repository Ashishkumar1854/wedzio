"use client"

import { useState, useEffect, useRef } from "react";
import Image from "next/image"
import Link from "next/link"
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion"
import { Search, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react"
import Navbar from "@/components/navbar"
import SlideIndicator from "@/components/slide-indicator"

const slides = [
    {
    id: 1,
    location: "UDAIPUR",
    date: "DECEMBER 2023",
    title: "MEERA & VIKRAM",
    description:
      "The majestic palaces of Udaipur witnessed the royal union of Meera and Vikram. Their celebration was a blend of heritage and contemporary charm, creating a cinematic experience that will be cherished for generations.",
    video: "/videos/slide-3.mp4",
  },
  {
    id: 2,
    location: "MUMBAI",
    date: "OCTOBER 2023",
    title: "RIYA & ARJUN",
    description:
      "Under the starlit sky of Mumbai, Riya and Arjun's celebration was a symphony of traditions and modern elegance. Their story unfolded like poetry, with moments of laughter, tears, and dance that painted the perfect picture of their love.",
    video: "/videos/slide-2.mp4",
  },
  {
    id: 3,
    location: "BAHRAIN",
    date: "NOVEMBER 2023",
    title: "SANAYA & AAMIR",
    description:
      "Sanaya & Aamir's journey to their wedding day was interwoven with dreams shared with me over countless cups of chai on Edgware Road. A magical TWF rendition that accompanied Sanaya in her stunning Elan dress, walking towards Aamir, radiating pure joy.",
    video: "/videos/slide-1.mp4",
  },
]

const testimonials = [
  {
    id: 1,
    image: "/images/testimonial-1.jpg",
    name: "Mana & Michael",
    location: "New York, 2023",
    quote: "The WedZio team captured our special day in the most beautiful way possible. Every time we watch our film, we relive those moments exactly as they happened. They are truly artists who understand the essence of love and celebration."
  },
  {
    id: 2,
    image: "/images/testimonial-2.jpg",
    name: "Juhi & Harsh",
    location: "Delhi, 2022",
    quote: "WedZio made our wedding day unforgettable. Their attention to detail and creativity in capturing our moments was beyond our expectations. We couldn't be happier!"
  },
  {
    id: 3,
    image: "/images/testimonial-3.jpg",
    name: "Khusbu & Amardeep",
    location: "Punjab, 2023",
    quote: "From the first meeting to the final delivery, WedZio was professional and passionate. Our wedding film is a masterpiece that we will cherish forever."
  }
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8])

  useEffect(() => {
    setIsLoaded(true)

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 20000);

    return () => clearInterval(interval)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1))
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
  }

  return (
    <main className="min-h-screen bg-black text-white overflow-hidden">
      <div className="fixed top-0 left-0 w-full z-50 px-6 py-2 flex justify-between items-center">
        <div className="w-80">
          <Image src="/images/logo.png" alt="WedZio" width={200} height={100} className="object-contain" />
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
            Get Started<ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>

      <Navbar />

      <motion.div ref={containerRef} style={{ opacity, scale }} className="relative h-screen w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
          >
            <div className="relative h-full w-full">
              <video
                src={slides[currentSlide].video}
                autoPlay
                muted
                loop
                className="object-cover w-full h-full"
              />
              <div className="absolute inset-0 bg-black/30" />

              <div className="absolute bottom-20 left-40 max-w-xl z-10">
                {/* Location and Date */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                  className="flex items-center gap-2 mb-2"
                >
                  <span className="text-sm font-light">{slides[currentSlide].location}</span>
                  <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                  <span className="text-sm font-light">{slides[currentSlide].date}</span>
                </motion.div>

                {/* Title */}
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="text-5xl font-light mb-4"
                >
                  {slides[currentSlide].title}
                </motion.h1>

                {/* Description */}
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7, duration: 0.8 }}
                  className="text-sm font-light leading-relaxed"
                >
                  {slides[currentSlide].description}
                </motion.p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <button
          onClick={prevSlide}
          className="absolute left-24 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center rounded-full bg-black/30 backdrop-blur-sm hover:bg-black/50 transition-all duration-300"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-24 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center rounded-full bg-black/30 backdrop-blur-sm hover:bg-black/50 transition-all duration-300"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        <div className="absolute bottom-10 right-10 z-20">
          <SlideIndicator total={slides.length} current={currentSlide} onChange={setCurrentSlide} />
        </div>
      </motion.div>

      <section className="min-h-screen bg-black py-20 px-10 pl-20">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl font-light mb-8">Our Featured Films</h2>
          <p className="text-gray-400 mb-12">
            We capture the essence of your special day, turning fleeting moments into timeless memories. Our cinematic
            approach ensures that every emotion, every glance, and every promise is preserved forever.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: item * 0.1 }}
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ y: -10 }}
              className="group relative overflow-hidden rounded-lg aspect-video cursor-pointer"
            >
              <Image
                src={`/images/film-${item}.jpg`}
                alt={`Featured Film ${item}`}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 p-6 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <h3 className="text-xl font-medium mb-2">Wedding Film Title</h3>
                <p className="text-sm text-gray-300">Location • Date</p>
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

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex justify-center mt-16"
        >
          <Link
            href="/films"
            className="px-8 py-3 border border-white/20 rounded-full hover:bg-white hover:text-black transition-all duration-300 flex items-center gap-2"
          >
            View All Films <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </section>

      <section className="min-h-screen bg-gradient-to-b from-black to-[#0a0a0a] py-20 px-10 pl-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <h2 className="text-4xl font-light mb-6">About WedZio</h2>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Founded with a passion for storytelling, WedZio has revolutionized the way weddings are filmed in India.
                We believe that every love story is unique and deserves to be told in a way that captures its essence.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed">
                Our team of talented filmmakers and photographers work tirelessly to create cinematic masterpieces that
                transport you back to those magical moments whenever you watch them.
              </p>
              <Link
                href="/about"
                className="px-6 py-3 border border-white/20 rounded-full hover:bg-white hover:text-black transition-all duration-300 inline-flex items-center gap-2"
              >
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, margin: "-100px" }}
              className="relative h-[500px] rounded-lg overflow-hidden"
            >
              <Image src="/images/about.jpg" alt="About WedZio" fill className="object-cover" />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 px-10 bg-[#0a0a0a]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto text-center mb-16"
        >
          <h2 className="text-4xl font-light mb-6">Testimonials</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Hear what our couples have to say about their experience with WedZio.
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: testimonial.id * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-[#111111] p-8 rounded-lg"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full overflow-hidden relative">
                  <Image
                    src={testimonial.image}
                    alt={`Testimonial ${testimonial.id}`}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-medium">{testimonial.name}</h3>
                  <p className="text-sm text-gray-400">{testimonial.location}</p>
                </div>
              </div>
              <p className="text-gray-300 italic">"{testimonial.quote}"</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-20 px-10 bg-black">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-[#111] to-[#222] p-12 rounded-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-1/3 h-full opacity-40">
              <Image src="/images/pattern.jpg" alt="Pattern" fill className="object-cover" />
            </div>

            <div className="relative z-10 max-w-2xl">
              <h2 className="text-3xl font-light mb-6">We'd love to hear your story!</h2>
              <p className="text-gray-300 mb-8">
                Every love story is unique and deserves to be told in a special way. Let us know about your wedding
                plans, and we'll create a cinematic experience that you'll cherish forever.
              </p>
              <Link
                href="/enquire"
                className="px-8 py-3 bg-red-500 rounded-full hover:bg-red-600 transition-all duration-300 inline-flex items-center gap-2"
              >
                Enquire <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="py-16 px-10 bg-black border-t border-gray-800 pl-20">
        <div className="left-20 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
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
              <li className="text-gray-400">Bhilai, India</li>
              <li className="text-gray-400"><a href="mailto:nohitsinghchouhan594@gmail.com">info@wedzio.com</a></li>
              <li className="text-gray-400"><a href="tel:+91 9522494716">+91 9522494716</a></li>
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

