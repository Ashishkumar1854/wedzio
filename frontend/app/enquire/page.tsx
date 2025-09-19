"use client";

import type React from "react";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Search,
  ArrowRight,
  Calendar,
  Users,
  Camera,
  Heart,
  Star,
  Send,
  Check,
} from "lucide-react";
import Navbar from "@/components/navbar";

const packages = [
  {
    id: "essential",
    name: "Essential",
    price: "₹1,50,000",
    duration: "8 hours",
    features: [
      "Single camera coverage",
      "Highlight reel (3-5 minutes)",
      "Raw footage delivery",
      "Basic color correction",
      "Online gallery access",
      "2 weeks delivery",
    ],
    popular: false,
  },
  {
    id: "premium",
    name: "Premium",
    price: "₹2,50,000",
    duration: "12 hours",
    features: [
      "Dual camera coverage",
      "Cinematic highlight reel (5-8 minutes)",
      "Ceremony & reception coverage",
      "Professional color grading",
      "Drone footage (if permitted)",
      "Online gallery + USB delivery",
      "10 days delivery",
    ],
    popular: true,
  },
  {
    id: "luxury",
    name: "Luxury",
    price: "₹4,00,000",
    duration: "Full event",
    features: [
      "Multi-camera coverage",
      "Feature-length film (15-20 minutes)",
      "Pre-wedding shoot included",
      "Same-day highlight reel",
      "Professional audio recording",
      "Custom music composition",
      "Premium packaging",
      "1 week delivery",
    ],
    popular: false,
  },
];

const eventTypes = [
  "Hindu Wedding",
  "Christian Wedding",
  "Muslim Wedding",
  "Sikh Wedding",
  "Destination Wedding",
  "Court Marriage",
  "Pre-Wedding Shoot",
  "Engagement Ceremony",
  "Reception Party",
  "Other",
];

export default function EnquirePage() {
  const [formData, setFormData] = useState({
    // Personal Information
    brideName: "",
    groomName: "",
    email: "",
    phone: "",

    // Event Details
    eventDate: "",
    eventType: "",
    venue: "",
    guestCount: "",
    eventDuration: "",

    // Service Requirements
    selectedPackage: "",
    additionalServices: [] as string[],
    budget: "",

    // Additional Information
    hearAboutUs: "",
    specialRequests: "",
    previousWork: false,
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value, type } = e.target;

    if (type === "checkbox") {
      const checkbox = e.target as HTMLInputElement;
      if (checkbox.checked) {
        setFormData((prev) => ({
          ...prev,
          [name]: [...(prev[name as keyof typeof prev] as string[]), value],
        }));
      } else {
        setFormData((prev) => ({
          ...prev,
          [name]: (prev[name as keyof typeof prev] as string[]).filter(
            (item) => item !== value
          ),
        }));
      }
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
    setIsSubmitted(true);
  };

  const nextStep = () => {
    if (currentStep < 4) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  if (isSubmitted) {
    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center max-w-2xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-[#111] p-12 rounded-2xl"
          >
            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10 text-green-500" />
            </div>
            <h1 className="text-3xl font-light mb-4">Thank You!</h1>
            <p className="text-gray-400 mb-8">
              We've received your enquiry and will get back to you within 24
              hours. Our team is excited to discuss your special day and create
              something magical together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/"
                className="px-6 py-3 bg-red-500 rounded-full hover:bg-red-600 transition-all duration-300 inline-flex items-center justify-center gap-2"
              >
                Back to Home <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/films"
                className="px-6 py-3 border border-white/20 rounded-full hover:bg-white hover:text-black transition-all duration-300 inline-flex items-center justify-center gap-2"
              >
                View Our Work <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </main>
    );
  }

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
          <div className="text-center mb-12">
            <h1 className="text-4xl font-light mb-4">
              Let's Create Your Story
            </h1>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Tell us about your special day and we'll craft a cinematic
              experience that captures every precious moment.
            </p>
          </div>

          {/* Progress Bar */}
          <div className="mb-12">
            <div className="flex items-center justify-center mb-4">
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className="flex items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300 ${
                      currentStep >= step
                        ? "bg-red-500 text-white"
                        : "bg-[#111] text-gray-400"
                    }`}
                  >
                    {step}
                  </div>
                  {step < 4 && (
                    <div
                      className={`w-16 h-1 mx-2 transition-all duration-300 ${
                        currentStep > step ? "bg-red-500" : "bg-[#111]"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
            <div className="text-center text-sm text-gray-400">
              Step {currentStep} of 4
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Step 1: Personal Information */}
            {currentStep === 1 && (
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-[#111] p-8 rounded-2xl"
              >
                <div className="flex items-center gap-3 mb-6">
                  <Heart className="w-6 h-6 text-red-500" />
                  <h2 className="text-2xl font-light">
                    Tell Us About Yourselves
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="brideName"
                      className="block text-sm font-medium mb-2"
                    >
                      Bride's Name *
                    </label>
                    <input
                      type="text"
                      id="brideName"
                      name="brideName"
                      required
                      value={formData.brideName}
                      onChange={handleInputChange}
                      className="w-full bg-[#1a1a1a] border border-gray-800 rounded-lg px-4 py-3 focus:outline-none focus:border-red-500 transition-colors duration-300"
                      placeholder="Enter bride's name"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="groomName"
                      className="block text-sm font-medium mb-2"
                    >
                      Groom's Name *
                    </label>
                    <input
                      type="text"
                      id="groomName"
                      name="groomName"
                      required
                      value={formData.groomName}
                      onChange={handleInputChange}
                      className="w-full bg-[#1a1a1a] border border-gray-800 rounded-lg px-4 py-3 focus:outline-none focus:border-red-500 transition-colors duration-300"
                      placeholder="Enter groom's name"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full bg-[#1a1a1a] border border-gray-800 rounded-lg px-4 py-3 focus:outline-none focus:border-red-500 transition-colors duration-300"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium mb-2"
                    >
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full bg-[#1a1a1a] border border-gray-800 rounded-lg px-4 py-3 focus:outline-none focus:border-red-500 transition-colors duration-300"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 2: Event Details */}
            {currentStep === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-[#111] p-8 rounded-2xl"
              >
                <div className="flex items-center gap-3 mb-6">
                  <Calendar className="w-6 h-6 text-red-500" />
                  <h2 className="text-2xl font-light">Event Details</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="eventDate"
                      className="block text-sm font-medium mb-2"
                    >
                      Wedding Date *
                    </label>
                    <input
                      type="date"
                      id="eventDate"
                      name="eventDate"
                      required
                      value={formData.eventDate}
                      onChange={handleInputChange}
                      className="w-full bg-[#1a1a1a] border border-gray-800 rounded-lg px-4 py-3 focus:outline-none focus:border-red-500 transition-colors duration-300"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="eventType"
                      className="block text-sm font-medium mb-2"
                    >
                      Event Type *
                    </label>
                    <select
                      id="eventType"
                      name="eventType"
                      required
                      value={formData.eventType}
                      onChange={handleInputChange}
                      className="w-full bg-[#1a1a1a] border border-gray-800 rounded-lg px-4 py-3 focus:outline-none focus:border-red-500 transition-colors duration-300"
                    >
                      <option value="">Select event type</option>
                      {eventTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <label
                      htmlFor="venue"
                      className="block text-sm font-medium mb-2"
                    >
                      Venue/Location *
                    </label>
                    <input
                      type="text"
                      id="venue"
                      name="venue"
                      required
                      value={formData.venue}
                      onChange={handleInputChange}
                      className="w-full bg-[#1a1a1a] border border-gray-800 rounded-lg px-4 py-3 focus:outline-none focus:border-red-500 transition-colors duration-300"
                      placeholder="Venue name and city"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="guestCount"
                      className="block text-sm font-medium mb-2"
                    >
                      Expected Guest Count
                    </label>
                    <select
                      id="guestCount"
                      name="guestCount"
                      value={formData.guestCount}
                      onChange={handleInputChange}
                      className="w-full bg-[#1a1a1a] border border-gray-800 rounded-lg px-4 py-3 focus:outline-none focus:border-red-500 transition-colors duration-300"
                    >
                      <option value="">Select guest count</option>
                      <option value="50-100">50-100 guests</option>
                      <option value="100-200">100-200 guests</option>
                      <option value="200-300">200-300 guests</option>
                      <option value="300-500">300-500 guests</option>
                      <option value="500+">500+ guests</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="eventDuration"
                      className="block text-sm font-medium mb-2"
                    >
                      Event Duration
                    </label>
                    <select
                      id="eventDuration"
                      name="eventDuration"
                      value={formData.eventDuration}
                      onChange={handleInputChange}
                      className="w-full bg-[#1a1a1a] border border-gray-800 rounded-lg px-4 py-3 focus:outline-none focus:border-red-500 transition-colors duration-300"
                    >
                      <option value="">Select duration</option>
                      <option value="half-day">Half Day (4-6 hours)</option>
                      <option value="full-day">Full Day (8-10 hours)</option>
                      <option value="multi-day">Multi-Day Event</option>
                    </select>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 3: Package Selection */}
            {currentStep === 3 && (
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-8"
              >
                <div className="flex items-center gap-3 mb-6">
                  <Camera className="w-6 h-6 text-red-500" />
                  <h2 className="text-2xl font-light">Choose Your Package</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {packages.map((pkg) => (
                    <motion.div
                      key={pkg.id}
                      whileHover={{ y: -5 }}
                      className={`relative bg-[#111] p-6 rounded-2xl border-2 transition-all duration-300 cursor-pointer ${
                        formData.selectedPackage === pkg.id
                          ? "border-red-500"
                          : "border-transparent hover:border-gray-700"
                      }`}
                      onClick={() =>
                        setFormData((prev) => ({
                          ...prev,
                          selectedPackage: pkg.id,
                        }))
                      }
                    >
                      {pkg.popular && (
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                          <div className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                            <Star className="w-3 h-3" />
                            Most Popular
                          </div>
                        </div>
                      )}

                      <div className="text-center mb-6">
                        <h3 className="text-xl font-medium mb-2">{pkg.name}</h3>
                        <div className="text-3xl font-light text-red-500 mb-1">
                          {pkg.price}
                        </div>
                        <div className="text-sm text-gray-400">
                          {pkg.duration} coverage
                        </div>
                      </div>

                      <ul className="space-y-3">
                        {pkg.features.map((feature, index) => (
                          <li
                            key={index}
                            className="flex items-center gap-2 text-sm"
                          >
                            <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>

                      <input
                        type="radio"
                        name="selectedPackage"
                        value={pkg.id}
                        checked={formData.selectedPackage === pkg.id}
                        onChange={handleInputChange}
                        className="absolute top-4 right-4"
                      />
                    </motion.div>
                  ))}
                </div>

                <div className="bg-[#111] p-6 rounded-2xl">
                  <h3 className="text-lg font-medium mb-4">
                    Additional Services
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      "Pre-wedding shoot",
                      "Same-day highlight reel",
                      "Drone footage",
                      "Additional camera operator",
                      "Live streaming",
                      "Photo slideshow",
                      "Custom music composition",
                      "Extended coverage hours",
                    ].map((service) => (
                      <label
                        key={service}
                        className="flex items-center gap-3 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          name="additionalServices"
                          value={service}
                          checked={formData.additionalServices.includes(
                            service
                          )}
                          onChange={handleInputChange}
                          className="w-4 h-4 text-red-500 bg-[#1a1a1a] border-gray-800 rounded focus:ring-red-500"
                        />
                        <span className="text-sm">{service}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="bg-[#111] p-6 rounded-2xl">
                  <label
                    htmlFor="budget"
                    className="block text-sm font-medium mb-2"
                  >
                    Budget Range
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleInputChange}
                    className="w-full bg-[#1a1a1a] border border-gray-800 rounded-lg px-4 py-3 focus:outline-none focus:border-red-500 transition-colors duration-300"
                  >
                    <option value="">Select budget range</option>
                    <option value="1-2L">₹1-2 Lakhs</option>
                    <option value="2-3L">₹2-3 Lakhs</option>
                    <option value="3-5L">₹3-5 Lakhs</option>
                    <option value="5L+">₹5+ Lakhs</option>
                  </select>
                </div>
              </motion.div>
            )}

            {/* Step 4: Additional Information */}
            {currentStep === 4 && (
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-[#111] p-8 rounded-2xl"
              >
                <div className="flex items-center gap-3 mb-6">
                  <Users className="w-6 h-6 text-red-500" />
                  <h2 className="text-2xl font-light">Final Details</h2>
                </div>

                <div className="space-y-6">
                  <div>
                    <label
                      htmlFor="hearAboutUs"
                      className="block text-sm font-medium mb-2"
                    >
                      How did you hear about us?
                    </label>
                    <select
                      id="hearAboutUs"
                      name="hearAboutUs"
                      value={formData.hearAboutUs}
                      onChange={handleInputChange}
                      className="w-full bg-[#1a1a1a] border border-gray-800 rounded-lg px-4 py-3 focus:outline-none focus:border-red-500 transition-colors duration-300"
                    >
                      <option value="">Select an option</option>
                      <option value="google">Google Search</option>
                      <option value="instagram">Instagram</option>
                      <option value="facebook">Facebook</option>
                      <option value="referral">Friend/Family Referral</option>
                      <option value="vendor">Wedding Vendor</option>
                      <option value="website">Wedding Website</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="specialRequests"
                      className="block text-sm font-medium mb-2"
                    >
                      Special Requests or Vision
                    </label>
                    <textarea
                      id="specialRequests"
                      name="specialRequests"
                      rows={5}
                      value={formData.specialRequests}
                      onChange={handleInputChange}
                      className="w-full bg-[#1a1a1a] border border-gray-800 rounded-lg px-4 py-3 focus:outline-none focus:border-red-500 transition-colors duration-300 resize-none"
                      placeholder="Tell us about your vision, any specific shots you want, cultural traditions to capture, or any other special requirements..."
                    />
                  </div>

                  <div>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        name="previousWork"
                        checked={formData.previousWork}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            previousWork: e.target.checked,
                          }))
                        }
                        className="w-4 h-4 text-red-500 bg-[#1a1a1a] border-gray-800 rounded focus:ring-red-500"
                      />
                      <span className="text-sm">
                        I have viewed WedZio's previous work and portfolio
                      </span>
                    </label>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between items-center pt-8">
              <button
                type="button"
                onClick={prevStep}
                disabled={currentStep === 1}
                className={`px-6 py-3 rounded-full transition-all duration-300 flex items-center gap-2 ${
                  currentStep === 1
                    ? "bg-gray-800 text-gray-500 cursor-not-allowed"
                    : "bg-[#111] text-white hover:bg-gray-800"
                }`}
              >
                <ArrowRight className="w-4 h-4 rotate-180" />
                Previous
              </button>

              {currentStep < 4 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="px-6 py-3 bg-red-500 rounded-full hover:bg-red-600 transition-all duration-300 flex items-center gap-2"
                >
                  Next
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  className="px-8 py-3 bg-red-500 rounded-full hover:bg-red-600 transition-all duration-300 flex items-center gap-2"
                >
                  Submit Enquiry
                  <Send className="w-4 h-4" />
                </button>
              )}
            </div>
          </form>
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
