"use client";

import { motion } from "framer-motion";
import { Cake, BarChart3 } from "lucide-react";
import { birthdayEventMonthlyData } from "@/data/meetingData";

export default function BirthdayEventChartSlide() {
  const maxSales = Math.max(...birthdayEventMonthlyData.map((d) => d.sales));

  return (
    <div className="w-full h-full bg-white flex flex-col p-10">
      {/* 헤더 */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-4 mb-8"
      >
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center shadow-lg">
          <BarChart3 className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800">생일이벤트팀 월별 매출</h2>
          <p className="text-gray-500 text-sm">2025년 기준 월별 실적 현황</p>
        </div>
      </motion.div>

      {/* 차트 영역 */}
      <div className="flex-1 flex flex-col">
        {/* 차트 */}
        <div className="flex-1 flex items-end gap-3 px-4">
          {birthdayEventMonthlyData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ height: 0 }}
              animate={{ height: `${(item.sales / maxSales) * 100}%` }}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.05, ease: "easeOut" }}
              className="flex-1 flex flex-col items-center justify-end"
            >
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.5 + index * 0.05 }}
                className="text-xs font-bold text-primary-600 mb-1"
              >
                {item.sales.toLocaleString()}
              </motion.div>
              <div
                className="w-full rounded-t-xl relative overflow-hidden"
                style={{
                  height: "100%",
                  background: `linear-gradient(180deg, ${item.fill} 0%, ${item.fill}99 100%)`,
                }}
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.3 }}
                  transition={{ duration: 0.3, delay: 0.6 + index * 0.05 }}
                  className="absolute inset-0 bg-gradient-to-t from-white/0 to-white/30"
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* X축 라벨 */}
        <div className="flex gap-3 px-4 pt-3 border-t border-gray-200 mt-2">
          {birthdayEventMonthlyData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.3 + index * 0.03 }}
              className="flex-1 text-center text-sm font-medium text-gray-600"
            >
              {item.month}
            </motion.div>
          ))}
        </div>
      </div>

      {/* 하단 요약 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1 }}
        className="grid grid-cols-4 gap-4 mt-6"
      >
        <div className="bg-primary-50 rounded-xl p-4 text-center">
          <p className="text-xs text-gray-500 mb-1">최고 매출</p>
          <p className="text-lg font-bold text-primary-600">8월 · 3,400만원</p>
        </div>
        <div className="bg-primary-50 rounded-xl p-4 text-center">
          <p className="text-xs text-gray-500 mb-1">최저 매출</p>
          <p className="text-lg font-bold text-gray-600">11월 · 700만원</p>
        </div>
        <div className="bg-primary-50 rounded-xl p-4 text-center">
          <p className="text-xs text-gray-500 mb-1">연간 합계</p>
          <p className="text-lg font-bold text-primary-600">약 1.99억원</p>
        </div>
        <div className="bg-primary-50 rounded-xl p-4 text-center">
          <p className="text-xs text-gray-500 mb-1">월 평균</p>
          <p className="text-lg font-bold text-primary-600">약 1,660만원</p>
        </div>
      </motion.div>
    </div>
  );
}
