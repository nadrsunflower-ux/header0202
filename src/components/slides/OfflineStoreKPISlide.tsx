"use client";

import { motion } from "framer-motion";
import { Store, TrendingUp, Calendar, Info } from "lucide-react";
import { offlineStoreMonthlyData, offlineStoreQuarterlyKPI } from "@/data/meetingData";

export default function OfflineStoreKPISlide() {
  const maxSales = Math.max(...offlineStoreMonthlyData.map((d) => d.sales));

  return (
    <div className="w-full h-full bg-gradient-to-br from-blue-50 via-white to-cyan-50 flex flex-col p-10">
      {/* 헤더 */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-4 mb-4"
      >
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg">
          <Store className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800">오프라인 악센트 아이디 매장</h2>
          <p className="text-gray-500 text-sm">신청 매출 기준 KPI</p>
        </div>
      </motion.div>

      <div className="flex-1 grid grid-cols-2 gap-6">
        {/* 왼쪽: 월별 매출 차트 */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white rounded-2xl p-5 shadow-lg border border-blue-100"
        >
          <h3 className="text-lg font-bold text-gray-800 mb-4">월별 신청 매출 현황</h3>

          {/* 배경 정보 */}
          <div className="bg-blue-50 rounded-xl p-3 mb-4 text-sm">
            <div className="flex items-center gap-2 mb-2">
              <Info className="w-4 h-4 text-blue-500" />
              <span className="font-medium text-blue-700">2025년 6개월(7~12월) 월 평균: 1,373만 원</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
              <div className="flex items-center gap-1">
                <Calendar className="w-3 h-3 text-blue-400" />
                <span>중,고등학교 방학: 7월 중순~8월 중순 & 1~2월</span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="w-3 h-3 text-blue-400" />
                <span>대학교 방학: 6월 중순~8월 말 & 12월 중순~2월</span>
              </div>
            </div>
          </div>

          {/* 차트 */}
          <div className="flex items-end gap-1.5 h-36">
            {offlineStoreMonthlyData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ height: 0 }}
                animate={{ height: `${(item.sales / maxSales) * 100}%` }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.05 }}
                className="flex-1 flex flex-col items-center justify-end"
              >
                <span className="text-[10px] font-bold text-blue-600 mb-1">
                  {item.sales >= 1000 ? `${(item.sales / 100).toFixed(0)}` : item.sales}
                </span>
                <div
                  className="w-full rounded-t-lg bg-gradient-to-t from-blue-500 to-blue-400"
                  style={{ height: "100%" }}
                />
              </motion.div>
            ))}
          </div>
          <div className="flex gap-1.5 mt-1">
            {offlineStoreMonthlyData.map((item, index) => (
              <span key={index} className="flex-1 text-center text-[10px] text-gray-500">
                {item.month}
              </span>
            ))}
          </div>
        </motion.div>

        {/* 오른쪽: 분기별 KPI */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-white rounded-2xl p-5 shadow-lg border border-blue-100 flex flex-col"
        >
          <h3 className="text-lg font-bold text-gray-800 mb-4">분기별 KPI 목표</h3>

          <div className="flex-1 space-y-4">
            {offlineStoreQuarterlyKPI.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-4 border border-blue-100"
              >
                <div className="flex items-center justify-between">
                  <span className="bg-blue-500 text-white text-sm font-bold px-3 py-1 rounded-lg">
                    {item.quarter}
                  </span>
                  <span className="text-sm font-medium text-gray-700">{item.target}</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* 하이라이트 */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.9 }}
            className="mt-4 pt-4 border-t border-gray-100"
          >
            <div className="flex items-center gap-2 text-blue-600">
              <TrendingUp className="w-5 h-5" />
              <span className="font-medium">1월 신청 매출 약 2,400만 원 달성!</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
