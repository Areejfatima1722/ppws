"use client";

import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="min-h-screen bg-linear-to-br from-purple-600 via-pink-500 to-blue-500 text-white">

      {/* Header */}
      <header className="flex justify-between p-6 backdrop-blur-md bg-white/10">
        <h1 className="text-xl font-bold">ModernUI</h1>
        <nav className="space-x-6">
          <button>Home</button>
          <button>About</button>
          <button>Contact</button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="text-center mt-20 px-5">

        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-bold"
        >
          Next Gen UI ✨
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-4 text-lg text-white/80"
        >
          Glassmorphism + Animations + Gradients
        </motion.p>

        <motion.img
          src="/img.jpg"
          className="mx-auto mt-10 w-60 rounded-2xl shadow-xl"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
        />

      </section>

      {/* Glass Cards */}
      <section className="grid grid-cols-3 gap-6 p-10">

        {[1,2,3].map((item) => (
          <motion.div
            key={item}
            whileHover={{ scale: 1.05 }}
            className="p-6 rounded-2xl backdrop-blur-lg bg-white/20 border border-white/30 shadow-lg"
          >
            <h2 className="text-xl font-semibold">Card {item}</h2>
            <p className="text-white/80 mt-2">
              Modern glass UI component
            </p>
          </motion.div>
        ))}

      </section>

      {/* Contact */}
      <section className="p-10 text-center">

        <h2 className="text-2xl font-bold">Contact Me</h2>

        <div className="mt-6 space-y-4 max-w-md mx-auto">
          <input
            placeholder="Email"
            className="w-full p-3 rounded-lg bg-white/20 backdrop-blur text-white placeholder-white/70"
          />

          <button className="w-full py-3 rounded-lg bg-linear-to-r from-pink-500 to-purple-500 hover:scale-105 transition">
            Send Message 🚀
          </button>
        </div>

      </section>

      {/* Footer */}
      <footer className="text-center p-6 bg-black/30 backdrop-blur">
        © 2026 Modern UI
      </footer>

    </main>
  );
}