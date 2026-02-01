"use client";

import { motion } from "framer-motion";
import { Heart, MessageCircle, Sparkles } from "lucide-react";

export default function EndingSlide() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-primary-100 via-white to-accent-100 flex flex-col items-center justify-center relative overflow-hidden">
      {/* 배경 장식 */}
      <motion.div
        className="absolute top-20 left-20 w-40 h-40 rounded-full bg-primary-200/40"
        animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute bottom-20 right-20 w-56 h-56 rounded-full bg-accent-200/40"
        animate={{ scale: [1.2, 1, 1.2], rotate: [360, 180, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute top-1/3 right-1/3 w-24 h-24 rounded-full bg-primary-300/30"
        animate={{ y: [0, -30, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/3 left-1/3 w-20 h-20 rounded-full bg-accent-300/30"
        animate={{ y: [0, 30, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* 스파클 효과 */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            top: `${20 + Math.random() * 60}%`,
            left: `${10 + Math.random() * 80}%`,
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: [0, 1, 0], scale: [0, 1, 0] }}
          transition={{ duration: 2, delay: i * 0.5, repeat: Infinity }}
        >
          <Sparkles className="w-6 h-6 text-primary-400" />
        </motion.div>
      ))}

      {/* 메인 콘텐츠 */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-center z-10"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4, type: "spring" }}
          className="inline-block mb-8"
        >
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary-400 to-accent-500 flex items-center justify-center shadow-2xl">
            <Heart className="w-12 h-12 text-white" />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-5xl font-bold mb-4"
        >
          <span className="bg-gradient-to-r from-primary-500 via-purple-500 to-accent-500 bg-clip-text text-transparent">
            감사합니다
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-xl text-gray-500 mb-8"
        >
          2월 1차 임원진회의
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="flex items-center justify-center gap-3 bg-white/80 backdrop-blur px-6 py-3 rounded-full shadow-lg"
        >
          <MessageCircle className="w-5 h-5 text-primary-500" />
          <span className="text-gray-600">질문이나 의견이 있으시면 말씀해 주세요</span>
        </motion.div>
      </motion.div>

      {/* 푸터 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.2 }}
        className="absolute bottom-8 text-gray-400 text-sm"
      >
        header weekly · 2026
      </motion.div>
    </div>
  );
}
