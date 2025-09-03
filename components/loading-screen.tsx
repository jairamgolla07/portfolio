"use client"

import { motion } from "framer-motion"
import { Code, Database, Layers, Trophy } from "lucide-react"

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center z-50">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded-full filter blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-blue-500/30 to-cyan-500/30 rounded-full filter blur-3xl animate-pulse-slow animation-delay-3000"></div>
      </div>

      <div className="relative z-10 text-center">
        {/* Logo Animation */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-8"
        >
          <div className="w-20 h-20 mx-auto bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center">
            <span className="text-2xl font-bold text-white">GJ</span>
          </div>
        </motion.div>

        {/* Name Animation */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-4xl font-bold mb-4 bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 bg-clip-text text-transparent"
        >
          Golla Jai Ram
        </motion.h1>

        {/* Subtitle Animation */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-gray-400 mb-8"
        >
          AI&ML Student & Python Developer
        </motion.p>

        {/* Floating Icons */}
        <div className="relative w-32 h-32 mx-auto mb-8">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            className="absolute inset-0"
          >
            <motion.div
              className="absolute top-0 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-purple-500/20 rounded-full flex items-center justify-center"
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            >
              <Code className="h-4 w-4 text-purple-400" />
            </motion.div>
            <motion.div
              className="absolute right-0 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-blue-500/20 rounded-full flex items-center justify-center"
              animate={{ x: [-5, 5, -5] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 0.5 }}
            >
              <Database className="h-4 w-4 text-blue-400" />
            </motion.div>
            <motion.div
              className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center"
              animate={{ y: [5, -5, 5] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 1 }}
            >
              <Layers className="h-4 w-4 text-green-400" />
            </motion.div>
            <motion.div
              className="absolute left-0 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-yellow-500/20 rounded-full flex items-center justify-center"
              animate={{ x: [5, -5, 5] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 1.5 }}
            >
              <Trophy className="h-4 w-4 text-yellow-400" />
            </motion.div>
          </motion.div>
        </div>

        {/* Loading Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="w-64 h-1 bg-gray-700 rounded-full mx-auto overflow-hidden"
        >
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 2, delay: 1.2, ease: "easeInOut" }}
            className="h-full bg-gradient-to-r from-green-400 to-blue-500 rounded-full"
          />
        </motion.div>

        {/* Loading Text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="text-gray-500 mt-4 text-sm"
        >
          Loading portfolio...
        </motion.p>
      </div>
    </div>
  )
}
