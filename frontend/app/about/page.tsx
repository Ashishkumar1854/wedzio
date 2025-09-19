"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Search, ArrowRight, Award, Users, Camera, Heart } from "lucide-react";
import Navbar from "@/components/navbar";

const stats = [
  { number: "500+", label: "Weddings Filmed" },
  { number: "50+", label: "Cities Covered" },
  { number: "8+", label: "Years Experience" },
  { number: "100%", label: "Happy Couples" },
];

const values = [
  {
    icon: Heart,
    title: "Passion for Love Stories",
    description:
      "Every wedding is a unique love story, and we're passionate about capturing the emotions, moments, and memories that make each celebration special.",
  },
  {
    icon: Camera,
    title: "Cinematic Excellence",
    description:
      "We combine artistic vision with technical expertise to create films that are not just videos, but cinematic experiences that transport you back to your special day.",
  },
  {
    icon: Users,
    title: "Personal Connection",
    description:
      "We believe in building genuine relationships with our couples. Your story becomes our story, and we're invested in making your wedding film truly reflect who you are.",
  },
  {
    icon: Award,
    title: "Uncompromising Quality",
    description:
      "From pre-production planning to final delivery, we maintain the highest standards of quality in every aspect of our work, ensuring your film is nothing short of extraordinary.",
  },
];

export default function AboutPage() {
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

      {/* Hero Section */}
      <section className="pt-24 px-10 pl-20 pb-20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl font-light mb-4 pt-6">About WedZio</h1>
            <p className="text-gray-400 max-w-3xl mx-auto text-lg">
              We are storytellers, dreamers, and artists who believe that every
              love story deserves to be told in the most beautiful way possible.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2 className="text-3xl font-light mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-300">
                <p>
                  Founded in 2016 with a simple yet powerful vision: to
                  revolutionize wedding cinematography in India. What started as
                  a passion project by a group of film enthusiasts has grown
                  into one of the most sought-after wedding film companies in
                  the country.
                </p>
                <p>
                  Our journey began when we realized that traditional wedding
                  videos were missing something crucial - the soul of the
                  celebration. We set out to change that by bringing cinematic
                  storytelling techniques to wedding films, creating movies that
                  couples would want to watch again and again.
                </p>
                <p>
                  Today, WedZio has filmed over 500 weddings across 50+ cities,
                  each one unique, each one special. We've had the privilege of
                  capturing love stories from intimate ceremonies to grand
                  celebrations, from traditional rituals to contemporary
                  exchanges of vows.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative h-[500px] rounded-2xl overflow-hidden"
            >
              <Image
                src="/images/about-story.jpg"
                alt="WedZio Story"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20"
          >
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-light text-red-500 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-10 pl-20 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-[#111] p-8 rounded-2xl"
            >
              <h2 className="text-2xl font-light mb-6">Our Mission</h2>
              <p className="text-gray-300 leading-relaxed">
                To create timeless cinematic experiences that capture the
                essence of love, celebration, and human connection. We strive to
                tell each couple's unique story through our lens, preserving
                their most precious moments in films that will be treasured for
                generations.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-[#111] p-8 rounded-2xl"
            >
              <h2 className="text-2xl font-light mb-6">Our Vision</h2>
              <p className="text-gray-300 leading-relaxed">
                To be the leading wedding cinematography company that sets new
                standards in the industry. We envision a world where every
                couple has access to beautiful, cinematic wedding films that
                truly reflect their love story and the joy of their celebration.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-10 pl-20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-light mb-6">Our Values</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              These core values guide everything we do and shape the way we
              approach each wedding film.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                  className="bg-[#111] p-8 rounded-2xl"
                >
                  <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mb-6">
                    <Icon className="w-8 h-8 text-red-500" />
                  </div>
                  <h3 className="text-xl font-medium mb-4">{value.title}</h3>
                  <p className="text-gray-300 leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 px-10 pl-20 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-light mb-6">Our Process</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              From the first consultation to the final delivery, we ensure a
              seamless and enjoyable experience.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Consultation & Planning",
                description:
                  "We start with understanding your vision, preferences, and the unique elements of your celebration.",
              },
              {
                step: "02",
                title: "Filming & Capturing",
                description:
                  "Our experienced team captures every precious moment with state-of-the-art equipment and artistic vision.",
              },
              {
                step: "03",
                title: "Editing & Delivery",
                description:
                  "We craft your story in post-production, creating a cinematic masterpiece that you'll treasure forever.",
              },
            ].map((process, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl font-light text-red-500 mb-4">
                  {process.step}
                </div>
                <h3 className="text-xl font-medium mb-4">{process.title}</h3>
                <p className="text-gray-400">{process.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-10 pl-20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-[#111] to-[#222] p-12 rounded-2xl text-center relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-1/3 h-full opacity-10">
              <Image
                src="/images/pattern.png"
                alt="Pattern"
                fill
                className="object-cover"
              />
            </div>

            <div className="relative z-10">
              <h2 className="text-3xl font-light mb-6">
                Ready to Tell Your Story?
              </h2>
              <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
                Let's create something beautiful together. Get in touch with us
                to discuss your wedding film and start your cinematic journey.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact"
                  className="px-8 py-3 bg-red-500 rounded-full hover:bg-red-600 transition-all duration-300 inline-flex items-center justify-center gap-2"
                >
                  Get In Touch <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/films"
                  className="px-8 py-3 border border-white/20 rounded-full hover:bg-white hover:text-black transition-all duration-300 inline-flex items-center justify-center gap-2"
                >
                  View Our Work <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="py-16 px-10 pl-20 bg-black border-t border-gray-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <Image
              src="/images/logo.png"
              alt="WedZio"
              width={160}
              height={80}
              className="object-contain mb-6"
            />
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
                <Link
                  href="/"
                  className="text-gray-400 hover:text-white transition-colors duration-300"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/films"
                  className="text-gray-400 hover:text-white transition-colors duration-300"
                >
                  Films
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-gray-400 hover:text-white transition-colors duration-300"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/crew"
                  className="text-gray-400 hover:text-white transition-colors duration-300"
                >
                  Crew
                </Link>
              </li>
              <li>
                <Link
                  href="/workshop"
                  className="text-gray-400 hover:text-white transition-colors duration-300"
                >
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
              Subscribe to our newsletter to get updates on our latest work and
              offers.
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
  );
}
