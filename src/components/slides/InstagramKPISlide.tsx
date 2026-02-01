"use client";

import { motion } from "framer-motion";
import { Instagram, Users, Play, TrendingUp, Info } from "lucide-react";
import { instagramFollowerKPI, instagramReelsKPI } from "@/data/meetingData";

export default function InstagramKPISlide() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-pink-50 via-white to-purple-50 flex flex-col p-10">
      {/* 헤더 */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-4 mb-6"
      >
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center shadow-lg">
          <Instagram className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800">인스타그램 KPI</h2>
          <p className="text-gray-500 text-sm">팔로워 & 릴스 조회수 목표</p>
        </div>
      </motion.div>

      <div className="flex-1 grid grid-cols-2 gap-6">
        {/* 팔로워 KPI */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white rounded-2xl p-6 shadow-lg border border-pink-100"
        >
          <div className="flex items-center gap-2 mb-4">
            <Users className="w-5 h-5 text-pink-500" />
            <h3 className="text-lg font-bold text-gray-800">팔로워 목표</h3>
          </div>

          {/* 현황 */}
          <div className="bg-pink-50 rounded-xl p-4 mb-4">
            <div className="flex items-center gap-2 mb-2">
              <Info className="w-4 h-4 text-pink-500" />
              <span className="text-sm text-pink-700 font-medium">배경</span>
            </div>
            <p className="text-sm text-gray-700">
              지난 약 한 달 동안 팔로워 <span className="font-bold text-pink-600">141명 증가</span>
              <br />
              <span className="text-gray-500">(3,400 → 3,541)</span>
            </p>
          </div>

          {/* 분기별 목표 */}
          <div className="space-y-3">
            {instagramFollowerKPI.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
                className="flex items-center justify-between"
              >
                <span className="text-sm font-medium text-gray-600">{item.quarter}</span>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-pink-600">
                    {item.target.toLocaleString()}명
                  </span>
                  {index === 0 && item.current && (
                    <span className="text-xs bg-pink-100 text-pink-600 px-2 py-0.5 rounded-full">
                      현재 {item.current.toLocaleString()}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* 목표 시각화 */}
          <div className="mt-4 pt-4 border-t border-gray-100">
            <div className="flex items-center gap-1">
              {[3541, 3800, 5000, 7000, 10000].map((val, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${(val / 10000) * 80}px` }}
                  transition={{ duration: 0.5, delay: 0.6 + i * 0.1 }}
                  className={`flex-1 rounded-t ${
                    i === 0 ? "bg-pink-300" : "bg-gradient-to-t from-pink-400 to-pink-500"
                  }`}
                />
              ))}
            </div>
            <div className="flex gap-1 mt-1 text-[10px] text-gray-400">
              <span className="flex-1 text-center">현재</span>
              <span className="flex-1 text-center">1Q</span>
              <span className="flex-1 text-center">2Q</span>
              <span className="flex-1 text-center">3Q</span>
              <span className="flex-1 text-center">4Q</span>
            </div>
          </div>
        </motion.div>

        {/* 릴스 KPI */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-white rounded-2xl p-6 shadow-lg border border-purple-100"
        >
          <div className="flex items-center gap-2 mb-4">
            <Play className="w-5 h-5 text-purple-500" />
            <h3 className="text-lg font-bold text-gray-800">릴스 조회수 목표</h3>
          </div>

          {/* 수익화 기준 */}
          <div className="bg-purple-50 rounded-xl p-4 mb-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-purple-500" />
              <span className="text-sm text-purple-700 font-medium">릴스 수익화 기준</span>
            </div>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• 30일 동안 릴스 조회수 합산 약 <span className="font-bold text-purple-600">10만 회 이상</span> 시 초대 확률 높음</li>
              <li>• 월 평균 릴스 조회수 <span className="font-bold text-purple-600">5~10만 회</span>일 때 수익화 발생</li>
            </ul>
          </div>

          {/* 분기별 목표 */}
          <div className="space-y-3">
            {instagramReelsKPI.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl"
              >
                <span className="bg-purple-100 text-purple-600 text-xs font-bold px-2 py-1 rounded-lg">
                  {item.quarter}
                </span>
                <span className="text-sm font-medium text-gray-700">{item.goal}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* 하단 노트 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.9 }}
        className="mt-4 text-center text-xs text-gray-400"
      >
        * 상황에 따라 유동적으로 변경될 수 있음
      </motion.div>
    </div>
  );
}
