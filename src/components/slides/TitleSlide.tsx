"use client";

import { motion } from "framer-motion";
import { Calendar, Users } from "lucide-react";

export default function TitleSlide() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-primary-50 via-white to-accent-50 flex flex-col items-center justify-center relative overflow-hidden">
      {/* 배경 장식 */}
      <motion.div
        className="absolute top-10 left-10 w-32 h-32 rounded-full bg-primary-200/30"
        animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute bottom-20 right-20 w-48 h-48 rounded-full bg-accent-200/30"
        animate={{ scale: [1.2, 1, 1.2], rotate: [360, 180, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute top-1/4 right-1/4 w-20 h-20 rounded-full bg-primary-300/20"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/3 left-1/4 w-16 h-16 rounded-full bg-accent-300/20"
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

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
          className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 px-6 py-2 rounded-full text-lg font-medium mb-8"
        >
          <Calendar className="w-5 h-5" />
          <span>2026년 2월</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-6xl font-bold mb-6"
        >
          <span className="bg-gradient-to-r from-primary-500 via-primary-600 to-accent-500 bg-clip-text text-transparent">
            2월 1차 임원진회의
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex items-center justify-center gap-3 text-gray-500 text-xl"
        >
          <Users className="w-6 h-6" />
          <span>header weekly</span>
        </motion.div>
      </motion.div>

      {/* 하단 안내 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.2 }}
        className="absolute bottom-8 text-gray-400 text-sm flex items-center gap-2"
      >
        <span>키보드 화살표 또는 스페이스바로 이동</span>
        <motion.span
          animate={{ x: [0, 5, 0] }}
          transition={{ duration: 1, repeat: Infinity }}
        >
          →
        </motion.span>
      </motion.div>
    </div>
  );
}
