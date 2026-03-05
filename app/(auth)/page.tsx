"use client";

import Header from "@/components/layout/Header";
import { useUser } from "@clerk/nextjs";
import { ArrowRight, AtomIcon, Edit, Share2, Sparkles } from "lucide-react";
import Link from "next/link";

export default function Page() {
  const { isSignedIn } = useUser();

  return (
    <div className="relative overflow-hidden">
      <Header />

      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50 -z-10"></div>

      {/* Floating glow */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-blue-400/20 blur-[120px] rounded-full"></div>

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 pt-28 pb-20 grid lg:grid-cols-2 gap-16 items-center">

        {/* Left */}
        <div className="text-center lg:text-left">
          <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight">
            Build Your Resume with{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              HelpResume
            </span>
          </h1>

          <p className="mt-6 text-lg text-gray-600 max-w-xl">
            Create stunning professional resumes in minutes using AI. 
            Stand out from the crowd and impress recruiters instantly.
          </p>

          <div className="mt-8 flex gap-4 flex-wrap justify-center lg:justify-start">
            <Link
              href={!isSignedIn ? "/sign-up" : "/dashboard"}
              className="flex items-center gap-2 px-8 py-4 rounded-full bg-blue-600 text-white font-semibold hover:bg-blue-700 transition shadow-lg"
            >
              Get Started
              <ArrowRight size={18} />
            </Link>

            <Link
              href="#features"
              className="px-8 py-4 rounded-full border border-gray-300 font-semibold hover:bg-gray-100 transition"
            >
              Learn More
            </Link>
          </div>

          {/* Trust Stats */}
          <div className="flex gap-10 mt-10 justify-center lg:justify-start text-sm text-gray-600">
            <div>
              <p className="text-2xl font-bold text-black">10+</p>
              Resumes Created
            </div>
            <div>
              <p className="text-2xl font-bold text-black">4.9★</p>
              User Rating
            </div>
            <div>
              <p className="text-2xl font-bold text-black">5 min</p>
              Avg. Build Time
            </div>
          </div>
        </div>

        {/* Right Hero Resume Preview */}
        <div className="relative flex justify-center">

          <div className="absolute w-[350px] h-[350px] bg-purple-400/20 blur-[120px] rounded-full"></div>

          <div className="relative bg-white rounded-xl shadow-2xl p-8 w-[320px] border hover:scale-105 transition">

            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="text-blue-500" size={18} />
              <span className="font-semibold">AI Resume</span>
            </div>

            <div className="space-y-3 text-sm text-gray-600">
              <div className="h-3 bg-gray-200 rounded w-3/4"></div>
              <div className="h-3 bg-gray-200 rounded w-1/2"></div>
              <div className="h-3 bg-gray-200 rounded w-2/3"></div>

              <div className="pt-4 space-y-2">
                <div className="h-2 bg-gray-200 rounded"></div>
                <div className="h-2 bg-gray-200 rounded"></div>
                <div className="h-2 bg-gray-200 rounded w-4/5"></div>
              </div>

              <div className="pt-4 space-y-2">
                <div className="h-2 bg-gray-200 rounded"></div>
                <div className="h-2 bg-gray-200 rounded w-3/4"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section
        id="features"
        className="max-w-7xl mx-auto px-6 py-24 text-center"
      >
        <h2 className="text-4xl font-bold mb-4">
          Create a Resume in 3 Easy Steps
        </h2>

        <p className="text-gray-600 mb-14">
          Our AI-powered workflow makes resume creation effortless.
        </p>

        <div className="grid md:grid-cols-3 gap-10">

          <div className="feature-card">
            <AtomIcon className="feature-icon" />
            <h3 className="feature-title">Choose Template</h3>
            <p className="feature-text">
              Pick a clean professional template recruiters love.
            </p>
          </div>

          <div className="feature-card">
            <Edit className="feature-icon" />
            <h3 className="feature-title">Fill Details</h3>
            <p className="feature-text">
              Add experience, education and skills with AI guidance.
            </p>
          </div>

          <div className="feature-card">
            <Share2 className="feature-icon" />
            <h3 className="feature-title">Export Resume</h3>
            <p className="feature-text">
              Download your resume or share it instantly with recruiters.
            </p>
          </div>
        </div>

        <div className="mt-16">
          <Link
            href={!isSignedIn ? "/sign-up" : "/dashboard"}
            className="px-10 py-4 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold hover:opacity-90 transition shadow-lg"
          >
            Start Building Now
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t py-8 text-center text-gray-500">
        © 2025 HelpResume - Chirag Prasad
      </footer>
    </div>
  );
}