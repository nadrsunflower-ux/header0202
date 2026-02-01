"use client";

import { motion } from "framer-motion";
import { Globe, Target, Clock, Sparkles } from "lucide-react";
import { onlineStoreKPI } from "@/data/meetingData";

export default function OnlineStoreKPISlide() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-green-50 via-white to-teal-50 flex flex-col p-10">
      {/* 헤더 */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-4 mb-8"
      >
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-green-500 to-teal-500 flex items-center justify-center shadow-lg">
          <Globe className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800">온라인 악센트 아이디</h2>
          <p className="text-gray-500 text-sm">매출 기준 KPI</p>
        </div>
      </motion.div>

      {/* 메인 콘텐츠 */}
      <div className="flex-1 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white rounded-3xl p-10 shadow-xl border border-green-100 max-w-2xl w-full text-center"
        >
          {/* 장식 */}
          <motion.div
            initial={{ rotate: 0 }}
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -top-6 -right-6 w-20 h-20 bg-gradient-to-br from-green-200 to-teal-200 rounded-full opacity-50"
          />

          {/* 분기 뱃지 */}
          <motion.div
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-6 py-2 rounded-full text-lg font-medium mb-6"
          >
            <Target className="w-5 h-5" />
            <span>{onlineStoreKPI.quarter} 목표</span>
          </motion.div>

          {/* 메인 목표 */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mb-8"
          >
            <p className="text-5xl font-bold bg-gradient-to-r from-green-500 to-teal-500 bg-clip-text text-transparent mb-2">
              총 매출 1,500만 원
            </p>
            <p className="text-xl text-gray-500">이상 달성</p>
          </motion.div>

          {/* 참고 사항 */}
          <motion.div
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.5 }}
            className="bg-gradient-to-r from-green-50 to-teal-50 rounded-xl p-5 border border-green-100"
          >
            <div className="flex items-center justify-center gap-2 text-green-700 mb-2">
              <Clock className="w-5 h-5" />
              <span className="font-medium">참고사항</span>
            </div>
            <p className="text-gray-600">{onlineStoreKPI.note}</p>
          </motion.div>

          {/* 데코레이션 */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-8 flex items-center justify-center gap-3"
          >
            <Sparkles className="w-5 h-5 text-green-400" />
            <span className="text-sm text-gray-400">곧 오픈 예정!</span>
            <Sparkles className="w-5 h-5 text-teal-400" />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
