"use client";

import { motion } from "framer-motion";
import { Youtube, Users, Clock, Film, Info, Target } from "lucide-react";
import { youtubeKPI } from "@/data/meetingData";

export default function YoutubeKPISlide() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-red-50 via-white to-orange-50 flex flex-col p-10">
      {/* 헤더 */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-4 mb-6"
      >
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center shadow-lg">
          <Youtube className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800">유튜브 KPI</h2>
          <p className="text-gray-500 text-sm">구독자 & 조회수 목표</p>
        </div>
      </motion.div>

      {/* 수익화 조건 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="bg-red-50 border border-red-100 rounded-xl p-5 mb-6"
      >
        <div className="flex items-center gap-2 mb-3">
          <Info className="w-5 h-5 text-red-500" />
          <span className="font-bold text-red-700">유튜브 채널 멤버십 & 수익화 조건</span>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white rounded-xl p-4">
            <p className="text-sm font-medium text-gray-600 mb-2">멤버십 조건</p>
            <ul className="text-sm text-gray-700 space-y-1">
              <li className="flex items-center gap-2">
                <Users className="w-4 h-4 text-red-400" />
                <span><span className="font-bold">500명</span> 이상의 구독자</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-red-400" />
                <span>1년 내 시청시간 <span className="font-bold">3,000시간</span> 이상</span>
              </li>
              <li className="flex items-center gap-2">
                <Film className="w-4 h-4 text-red-400" />
                <span>또는 쇼츠 조회수 <span className="font-bold">300만 회</span> 이상</span>
              </li>
            </ul>
          </div>
          <div className="bg-white rounded-xl p-4">
            <p className="text-sm font-medium text-gray-600 mb-2">수익화 조건</p>
            <ul className="text-sm text-gray-700 space-y-1">
              <li className="flex items-center gap-2">
                <Users className="w-4 h-4 text-red-400" />
                <span><span className="font-bold">1,000명</span> 이상의 구독자</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-red-400" />
                <span>1년 내 시청시간 <span className="font-bold">4,000시간</span> 이상</span>
              </li>
              <li className="flex items-center gap-2">
                <Film className="w-4 h-4 text-red-400" />
                <span>또는 쇼츠 조회수 <span className="font-bold">1,000만 회</span> 이상</span>
              </li>
            </ul>
          </div>
        </div>
      </motion.div>

      {/* 분기별 KPI 테이블 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="flex-1 bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden"
      >
        <div className="grid grid-cols-4 bg-gradient-to-r from-red-500 to-red-600 text-white">
          <div className="p-4 font-bold text-center border-r border-red-400/30">분기</div>
          <div className="p-4 font-bold text-center border-r border-red-400/30 flex items-center justify-center gap-2">
            <Users className="w-4 h-4" /> 구독자
          </div>
          <div className="p-4 font-bold text-center border-r border-red-400/30 flex items-center justify-center gap-2">
            <Clock className="w-4 h-4" /> 시청시간
          </div>
          <div className="p-4 font-bold text-center flex items-center justify-center gap-2">
            <Film className="w-4 h-4" /> 쇼츠 조회수
          </div>
        </div>
        {youtubeKPI.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
            className={`grid grid-cols-4 ${index % 2 === 0 ? "bg-gray-50" : "bg-white"}`}
          >
            <div className="p-4 text-center font-bold text-red-600 border-r border-gray-100">
              {item.quarter}
            </div>
            <div className="p-4 text-center text-gray-700 border-r border-gray-100">
              {item.subscribers === "-" ? (
                <span className="text-gray-400">-</span>
              ) : (
                <span className="font-medium">{item.subscribers}</span>
              )}
            </div>
            <div className="p-4 text-center text-gray-700 border-r border-gray-100">
              {item.watchTime === "-" ? (
                <span className="text-gray-400">-</span>
              ) : (
                <span className="font-medium">{item.watchTime}</span>
              )}
            </div>
            <div className="p-4 text-center text-gray-700">
              {item.shorts === "-" ? (
                <span className="text-gray-400">-</span>
              ) : (
                <span className="font-medium">{item.shorts}</span>
              )}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* 목표 요약 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.9 }}
        className="mt-6 flex items-center justify-center gap-3"
      >
        <Target className="w-5 h-5 text-red-500" />
        <span className="text-sm text-gray-600">
          <span className="font-bold text-red-600">4분기 목표:</span> 구독자 500명 이상 달성으로 채널 멤버십 조건 충족
        </span>
      </motion.div>
    </div>
  );
}
