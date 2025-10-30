"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Page() {
  return (
    <div className="relative min-h-screen bg-pink-50 text-gray-800 overflow-hidden">
      {/* Background video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-40"
      >
        <source src="/bg.mp4" type="video/mp4" />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-white/40 backdrop-blur-sm"></div>

      {/* Main content */}
      <main className="relative z-10 flex flex-col items-center text-center p-6 space-y-12">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="flex items-center justify-between w-full max-w-4xl"
        >
          <Image
            src="/samra1.jpg"
            alt="Samra"
            width={80}
            height={80}
            className="rounded-full border-4 border-pink-400 shadow-lg"
          />
          <h1 className="text-3xl md:text-5xl font-bold text-pink-600 drop-shadow-md">
            Samra Manak
          </h1>
        </motion.div>

        {/* Home Section */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          id="home"
          className="max-w-2xl"
        >
          <h2 className="text-2xl font-semibold mb-2">Welcome to My Portfolio 🌸</h2>
          <p className="text-gray-700">
            I’m a brilliant F.Sc (Medical) student who loves learning, teaching, and coding!
          </p>
        </motion.section>

        {/* About Section */}
        <motion.section
          id="about"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="max-w-3xl space-y-4"
        >
          <h2 className="text-2xl font-bold text-pink-600">About Me</h2>
          <p>
            🌷 I am Samra Manak — a passionate student with a medical background and a strong
            interest in technology. I enjoy exploring new skills, especially coding and
            designing beautiful websites.
          </p>
          <p>
            💡 Along with my studies, I love teaching others and helping them learn in simple
            and creative ways.
          </p>
          <div className="flex justify-center gap-4 mt-4">
            <Image
              src="/samra2.jpg"
              alt="Samra photo 2"
              width={150}
              height={150}
              className="rounded-2xl shadow-lg"
            />
            <Image
              src="/samra3.jpg"
              alt="Samra photo 3"
              width={150}
              height={150}
              className="rounded-2xl shadow-lg"
            />
          </div>
        </motion.section>

        {/* Contact Section */}
        <motion.section
          id="contact"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1 }}
          className="max-w-md"
        >
          <h2 className="text-2xl font-bold text-pink-600">Contact Me</h2>
          <p>
            Email:{" "}
            <Link
              href="mailto:samramanak52@gmail.com"
              className="text-pink-600 underline hover:text-pink-700"
            >
              samramanak52@gmail.com
            </Link>
          </p>
          <p>
            Phone:{" "}
            <Link
              href="tel:+923001234567"
              className="text-pink-600 underline hover:text-pink-700"
            >
              +92 
            </Link>
          </p>
        </motion.section>

        <footer className="text-sm text-gray-600 mt-10">
          © {new Date().getFullYear()} Samra Manak | Made with 💖 by Samra
        </footer>
      </main>
    </div>
  );
}
