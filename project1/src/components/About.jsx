import { motion } from "framer-motion";
import { Film, Info } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-gray-900 via-black to-gray-900 text-gray-100 flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl text-center space-y-6"
      >
        <div className="flex justify-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 100 }}
            className="bg-gray-800/60 p-4 rounded-2xl shadow-lg"
          >
            <Film className="w-12 h-12 text-yellow-400" />
          </motion.div>
        </div>

        <h1 className="text-4xl font-bold tracking-tight">
          About This App
        </h1>

        <p className="text-lg text-gray-400 leading-relaxed">
          This movie app is powered by the{" "}
          <span className="text-yellow-400 font-medium">TMDB API</span>.  
          Browse trending films, explore detailed information, and discover new favorites with a sleek and modern interface.  
        </p>

        <div className="grid sm:grid-cols-2 gap-6 mt-10">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-gray-800/50 p-6 rounded-2xl shadow-md"
          >
            <Info className="w-8 h-8 mb-3 text-blue-400 mx-auto" />
            <h2 className="text-xl font-semibold">Features</h2>
            <p className="text-sm text-gray-400 mt-2">
              Browse trending, search by title, and view detailed movie pages.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-gray-800/50 p-6 rounded-2xl shadow-md"
          >
            <Film className="w-8 h-8 mb-3 text-red-400 mx-auto" />
            <h2 className="text-xl font-semibold">Powered By</h2>
            <p className="text-sm text-gray-400 mt-2">
              Data provided by The Movie Database (TMDB).  
              All images & metadata belong to their respective owners.
            </p>
          </motion.div>
        </div>

        <p className="mt-10 text-sm text-gray-500">
          Built with ❤️ using React, TailwindCSS & Framer Motion.
        </p>
      </motion.div>
    </div>
  );
}
