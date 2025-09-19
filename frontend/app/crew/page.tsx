"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Search, ArrowRight, Camera, Edit, Music, Palette } from "lucide-react";
import Navbar from "@/components/navbar";

const teamMembers = [
  {
    name: "Arjun Sharma",
    role: "Founder & Creative Director",
    bio: "With over 8 years of experience in cinematography, Arjun founded WedZio with a vision to revolutionize wedding films. His artistic eye and passion for storytelling have made him one of the most sought-after wedding filmmakers in India.",
    image: "/images/crew-1.jpg",
    icon: Camera,
    specialties: ["Cinematic Direction", "Creative Vision", "Client Relations"],
  },
  {
    name: "Priya Mehta",
    role: "Lead Cinematographer",
    bio: "Priya brings a unique perspective to wedding cinematography with her background in documentary filmmaking. She has an exceptional ability to capture candid moments and emotions that tell the real story of each celebration.",
    image: "/images/crew-2.jpg",
    icon: Camera,
    specialties: [
      "Documentary Style",
      "Candid Photography",
      "Drone Operations",
    ],
  },
  {
    name: "Rohit Kumar",
    role: "Senior Editor",
    bio: "Rohit is the magic behind our post-production process. With his expertise in color grading and storytelling through editing, he transforms raw footage into cinematic masterpieces that couples treasure forever.",
    image: "/images/crew-3.jpg",
    icon: Edit,
    specialties: ["Color Grading", "Motion Graphics", "Sound Design"],
  },
  {
    name: "Kavya Patel",
    role: "Creative Producer",
    bio: "Kavya ensures that every project runs smoothly from conception to delivery. Her organizational skills and creative input help coordinate complex wedding shoots while maintaining the highest quality standards.",
    image: "/images/crew-4.jpg",
    icon: Palette,
    specialties: [
      "Project Management",
      "Creative Planning",
      "Client Coordination",
    ],
  },
  {
    name: "Vikram Singh",
    role: "Sound Engineer",
    bio: "Vikram specializes in capturing crystal-clear audio and creating immersive soundscapes for our films. His attention to detail ensures that every vow, laugh, and musical moment is perfectly preserved.",
    image: "/images/crew-5.jpg",
    icon: Music,
    specialties: ["Audio Recording", "Sound Mixing", "Music Composition"],
  },
  {
    name: "Ananya Gupta",
    role: "Assistant Director",
    bio: "Ananya is our rising star, bringing fresh perspectives and innovative techniques to every shoot. Her enthusiasm and technical skills make her an invaluable part of our creative team.",
    image: "/images/crew-6.jpg",
    icon: Camera,
    specialties: [
      "Second Camera",
      "Social Media Content",
      "Equipment Management",
    ],
  },
];

export default function CrewPage() {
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

      <div className="pt-24 px-10 pl-20 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto"
        >
          <div className="text-center mb-16">
            <h1 className="text-4xl font-light mb-4 pt-6">Meet Our Crew</h1>
            <p className="text-gray-400 max-w-3xl mx-auto text-lg">
              Behind every beautiful wedding film is a team of passionate
              artists, storytellers, and technical experts who bring your love
              story to life.
            </p>
          </div>

          {/* Team Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-[#111] p-8 rounded-2xl mb-16"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-2xl font-light mb-6">
                  Our Creative Family
                </h2>
                <p className="text-gray-300 mb-4">
                  At WedZio, we believe that great films are created by great
                  teams. Our crew is more than just a group of professionals –
                  we're a creative family united by our passion for storytelling
                  and our commitment to excellence.
                </p>
                <p className="text-gray-300">
                  Each member brings unique skills, perspectives, and
                  experiences that contribute to the magic of your wedding film.
                  From the initial planning stages to the final edit, our team
                  works collaboratively to ensure every detail is perfect.
                </p>
              </div>
              <div className="relative h-[300px] rounded-xl overflow-hidden">
                <Image
                  src="/images/team-photo.jpg"
                  alt="WedZio Team"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </motion.div>

          {/* Team Members */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => {
              const Icon = member.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="bg-[#111] rounded-2xl overflow-hidden group"
                >
                  <div className="relative h-80 overflow-hidden">
                    <Image
                      src={
                        member.image || "/placeholder.svg?height=400&width=300"
                      }
                      alt={member.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-red-500/20 rounded-full flex items-center justify-center">
                          <Icon className="w-5 h-5 text-red-500" />
                        </div>
                        <div>
                          <h3 className="text-lg font-medium">{member.name}</h3>
                          <p className="text-sm text-red-400">{member.role}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                      {member.bio}
                    </p>

                    <div>
                      <h4 className="text-sm font-medium mb-2">Specialties:</h4>
                      <div className="flex flex-wrap gap-2">
                        {member.specialties.map((specialty, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-[#1a1a1a] rounded-full text-xs text-gray-400"
                          >
                            {specialty}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Team Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mt-20 bg-gradient-to-r from-[#111] to-[#222] p-12 rounded-2xl"
          >
            <div className="text-center mb-12">
              <h2 className="text-2xl font-light mb-4">
                Our Collective Experience
              </h2>
              <p className="text-gray-400">
                Together, our team brings decades of experience and countless
                hours of dedication to every project.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { number: "25+", label: "Years Combined Experience" },
                { number: "500+", label: "Weddings Filmed Together" },
                { number: "15+", label: "Awards Won" },
                { number: "100%", label: "Team Satisfaction Rate" },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl font-light text-red-500 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-400 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Join Our Team */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <div className="bg-[#111] p-8 rounded-2xl">
              <h2 className="text-2xl font-light mb-4">
                Join Our Creative Family
              </h2>
              <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
                We're always looking for talented individuals who share our
                passion for storytelling and excellence. If you think you'd be a
                great fit for our team, we'd love to hear from you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact"
                  className="px-6 py-3 bg-red-500 rounded-full hover:bg-red-600 transition-all duration-300 inline-flex items-center justify-center gap-2"
                >
                  Get In Touch <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/films"
                  className="px-6 py-3 border border-white/20 rounded-full hover:bg-white hover:text-black transition-all duration-300 inline-flex items-center justify-center gap-2"
                >
                  See Our Work <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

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
