"use client"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Home, Film, Users, UserPlus, BookOpen, Newspaper, Phone } from "lucide-react"

const navItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "Films", href: "/films", icon: Film },
  { name: "About", href: "/about", icon: Users },
  { name: "Crew", href: "/crew", icon: UserPlus },
  { name: "Workshop", href: "/workshop", icon: BookOpen },
  { name: "Blog & Press", href: "/blog", icon: Newspaper },
  { name: "Contact", href: "/contact", icon: Phone },
]

export default function Navbar() {
  const [activeItem, setActiveItem] = useState(0)

  return (
    <motion.nav
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="fixed left-0 top-0 z-40 ml-6 pt-32"
    >
      <ul className="space-y-6">
        {navItems.map((item, index) => {
          const Icon = item.icon
          return (
            <li key={item.name}>
              <Link
                href={item.href}
                className="group relative flex items-center"
                onMouseEnter={() => setActiveItem(index)}
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${activeItem === index ? "bg-white text-black" : "bg-[#1a1a1a] text-white hover:bg-gray-800"}`}
                >
                  <Icon className="w-5 h-5" />
                </div>

                <div className="absolute left-12 origin-left">
                  {activeItem === index && (
                    <motion.div
                      initial={{ opacity: 0, x: -10, scale: 0.8 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, x: -10, scale: 0.8 }}
                      transition={{ duration: 0.2 }}
                      className="whitespace-nowrap bg-white text-black px-3 py-1 rounded text-sm"
                    >
                      {item.name}
                    </motion.div>
                  )}
                </div>
              </Link>
            </li>
          )
        })}
      </ul>
    </motion.nav>
  )
}

