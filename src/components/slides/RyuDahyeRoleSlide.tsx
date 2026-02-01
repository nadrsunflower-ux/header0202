"use client";

import { motion } from "framer-motion";
import { Cake, Star, CheckCircle, ArrowRight, User } from "lucide-react";
import { ryuDahyeRole } from "@/data/meetingData";

export default function RyuDahyeRoleSlide() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-primary-50 via-white to-pink-50 flex flex-col p-8">
      {/* 헤더 */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between mb-6"
      >
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center shadow-lg text-2xl">
            🎂
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-bold text-gray-800">{ryuDahyeRole.name}</h2>
              <span className="bg-primary-100 text-primary-600 text-sm font-medium px-3 py-1 rounded-full">
                {ryuDahyeRole.team}
              </span>
            </div>
            <p className="text-primary-600 font-medium">{ryuDahyeRole.mainResponsibility}</p>
          </div>
        </div>
      </motion.div>

      <div className="flex-1 grid grid-cols-2 gap-5">
        {/* 업무 권한 */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white rounded-2xl p-5 shadow-lg border border-primary-100"
        >
          <div className="flex items-center gap-2 mb-4">
            <Star className="w-5 h-5 text-primary-500" />
            <h3 className="text-lg font-bold text-gray-800">업무 권한</h3>
          </div>
          <div className="space-y-3">
            {ryuDahyeRole.authorities.map((auth, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
                className="flex items-start gap-3 p-3 bg-primary-50 rounded-xl"
              >
                <CheckCircle className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-700">{auth}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* 보고 라인 */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-white rounded-2xl p-5 shadow-lg border border-primary-100"
        >
          <div className="flex items-center gap-2 mb-4">
            <User className="w-5 h-5 text-primary-500" />
            <h3 className="text-lg font-bold text-gray-800">보고 라인</h3>
          </div>
          <div className="space-y-4">
            {ryuDahyeRole.reportingLines.map((line, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
                className="border border-gray-100 rounded-xl p-4"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm font-medium text-gray-800">{line.task}</span>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <ArrowRight className="w-4 h-4 text-primary-400" />
                  <span className="bg-primary-100 text-primary-700 text-xs font-bold px-2 py-1 rounded-lg">
                    {line.reportTo}
                  </span>
                </div>
                <p className="text-xs text-gray-500 bg-gray-50 rounded-lg p-2">
                  {line.note}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
