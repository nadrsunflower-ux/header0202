"use client";

import { motion } from "framer-motion";
import { Megaphone, Star, CheckCircle, ArrowRight, ArrowDown, User, Workflow } from "lucide-react";
import { kimJungyeonRole } from "@/data/meetingData";

export default function KimJungyeonRoleSlide() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-accent-50 via-white to-rose-50 flex flex-col p-8">
      {/* 헤더 */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between mb-5"
      >
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-accent-400 to-accent-600 flex items-center justify-center shadow-lg text-2xl">
            📢
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-bold text-gray-800">{kimJungyeonRole.name}</h2>
              <span className="bg-accent-100 text-accent-600 text-sm font-medium px-3 py-1 rounded-full">
                {kimJungyeonRole.team}
              </span>
            </div>
            <p className="text-accent-600 font-medium">{kimJungyeonRole.mainResponsibility}</p>
            <p className="text-xs text-gray-500">({kimJungyeonRole.subNote})</p>
          </div>
        </div>
      </motion.div>

      <div className="flex-1 grid grid-cols-3 gap-4">
        {/* 업무 방식 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white rounded-2xl p-5 shadow-lg border border-accent-100"
        >
          <div className="flex items-center gap-2 mb-4">
            <Workflow className="w-5 h-5 text-accent-500" />
            <h3 className="text-base font-bold text-gray-800">업무 진행 방식</h3>
          </div>

          <div className="space-y-3">
            <div className="bg-gradient-to-r from-accent-100 to-accent-50 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-1">
                <ArrowDown className="w-4 h-4 text-accent-600" />
                <span className="text-sm font-bold text-accent-700">탑다운</span>
              </div>
              <p className="text-sm text-gray-600">{kimJungyeonRole.workStyle.topDown}</p>
            </div>
            <div className="bg-gradient-to-r from-rose-100 to-rose-50 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-1">
                <ArrowDown className="w-4 h-4 text-rose-600 rotate-180" />
                <span className="text-sm font-bold text-rose-700">바텀업</span>
              </div>
              <p className="text-sm text-gray-600">{kimJungyeonRole.workStyle.bottomUp}</p>
            </div>
          </div>

          {/* 권한 */}
          <div className="mt-4 pt-4 border-t border-gray-100">
            <div className="flex items-center gap-2 mb-3">
              <Star className="w-4 h-4 text-accent-500" />
              <h4 className="text-sm font-bold text-gray-800">업무 권한</h4>
            </div>
            {kimJungyeonRole.authorities.map((auth, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
                className="flex items-start gap-2 mb-2"
              >
                <CheckCircle className="w-4 h-4 text-accent-400 flex-shrink-0 mt-0.5" />
                <span className="text-xs text-gray-600">{auth}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* 캠페인 프로세스 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-white rounded-2xl p-5 shadow-lg border border-accent-100"
        >
          <div className="flex items-center gap-2 mb-4">
            <Workflow className="w-5 h-5 text-accent-500" />
            <h3 className="text-base font-bold text-gray-800">캠페인 진행 순서</h3>
          </div>

          <div className="relative">
            {kimJungyeonRole.campaignProcess.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.4 + index * 0.08 }}
                className="flex items-center gap-3 mb-3"
              >
                <div className="relative">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent-400 to-accent-500 flex items-center justify-center text-white text-xs font-bold shadow-md">
                    {index + 1}
                  </div>
                  {index < kimJungyeonRole.campaignProcess.length - 1 && (
                    <div className="absolute top-8 left-1/2 w-0.5 h-4 bg-accent-200 -translate-x-1/2" />
                  )}
                </div>
                <span className="text-sm text-gray-700 font-medium">{step}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* 보고 라인 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-white rounded-2xl p-5 shadow-lg border border-accent-100"
        >
          <div className="flex items-center gap-2 mb-4">
            <User className="w-5 h-5 text-accent-500" />
            <h3 className="text-base font-bold text-gray-800">보고 라인</h3>
          </div>

          {kimJungyeonRole.reportingLines.map((line, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
              className="border border-gray-100 rounded-xl p-4"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-sm font-medium text-gray-800">{line.task}</span>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <ArrowRight className="w-4 h-4 text-accent-400" />
                <span className="bg-accent-100 text-accent-700 text-xs font-bold px-2 py-1 rounded-lg">
                  {line.reportTo}
                </span>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-gray-500 bg-gray-50 rounded-lg p-2">
                  {line.note}
                </p>
                {line.subNote && (
                  <p className="text-xs text-accent-600 bg-accent-50 rounded-lg p-2">
                    → {line.subNote}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
