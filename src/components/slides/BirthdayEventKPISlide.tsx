"use client";

import { motion } from "framer-motion";
import { Users, TrendingUp, AlertCircle, Target } from "lucide-react";
import { teamMembers } from "@/data/meetingData";

const quarterlyKPI = [
  {
    quarter: "1분기",
    months: "1~3월",
    target: 6100,
    previous: 6000,
    color: "from-pink-400 to-pink-500",
    bgColor: "bg-pink-50",
  },
  {
    quarter: "2분기",
    months: "4~6월",
    target: 4200,
    previous: 4070,
    color: "from-purple-400 to-purple-500",
    bgColor: "bg-purple-50",
  },
  {
    quarter: "3분기",
    months: "7~9월",
    target: 6800,
    previous: 6800,
    color: "from-primary-400 to-primary-500",
    bgColor: "bg-primary-50",
  },
  {
    quarter: "4분기",
    months: "10~12월",
    target: 3500,
    previous: 3250,
    color: "from-accent-400 to-accent-500",
    bgColor: "bg-accent-50",
  },
];

export default function BirthdayEventKPISlide() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-primary-50 via-white to-soft-pink flex flex-col p-10">
      {/* 헤더 */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between mb-6"
      >
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center shadow-lg">
            <Target className="w-7 h-7 text-white" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-800">생일이벤트팀 분기별 KPI</h2>
            <p className="text-gray-500 text-sm">생일이벤트 매출(와우 & 아이디 합산) 기준</p>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-primary-100 px-4 py-2 rounded-full">
          <Users className="w-4 h-4 text-primary-600" />
          <span className="text-primary-700 text-sm font-medium">
            {teamMembers.birthdayEventTeam.join(", ")}
          </span>
        </div>
      </motion.div>

      {/* 분기별 KPI 카드 */}
      <div className="flex-1 grid grid-cols-4 gap-5 mb-6">
        {quarterlyKPI.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
            className="bg-white rounded-2xl p-5 shadow-lg border border-gray-100 flex flex-col relative overflow-hidden"
          >
            {/* 배경 장식 */}
            <div className={`absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gradient-to-br ${item.color} opacity-10`} />

            {/* 분기 뱃지 */}
            <div className="flex items-center justify-between mb-4 relative z-10">
              <span className={`bg-gradient-to-r ${item.color} text-white text-sm font-bold px-3 py-1.5 rounded-lg shadow-md`}>
                {item.quarter}
              </span>
              <span className="text-xs text-gray-400">{item.months}</span>
            </div>

            {/* 목표 금액 */}
            <div className="flex-1 flex flex-col justify-center mb-4 relative z-10">
              <p className="text-sm text-gray-500 mb-1">매출 합계</p>
              <p className="text-3xl font-bold text-gray-800">
                {item.target.toLocaleString()}
                <span className="text-base font-medium text-gray-500">만 원</span>
              </p>
              <p className={`text-sm font-semibold bg-gradient-to-r ${item.color} bg-clip-text text-transparent mt-1`}>
                초과
              </p>
            </div>

            {/* 2025년 기준 */}
            <div className={`${item.bgColor} rounded-xl p-3 relative z-10`}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-gray-500">2025년 기준</span>
                <span className="text-sm font-bold text-gray-700">
                  약 {item.previous.toLocaleString()}만 원
                </span>
              </div>
              {/* 프로그레스 바 */}
              <div className="w-full bg-gray-200 rounded-full h-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(item.previous / item.target) * 100}%` }}
                  transition={{ duration: 0.8, delay: 0.5 + index * 0.1 }}
                  className={`h-full bg-gradient-to-r ${item.color} rounded-full`}
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* 하단 요약 */}
      <div className="grid grid-cols-2 gap-5">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="bg-gradient-to-r from-primary-500 to-accent-500 rounded-2xl p-5 text-white"
        >
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5" />
            <span className="font-medium">연간 목표 합계</span>
          </div>
          <p className="text-3xl font-bold">
            2억 600만 원 <span className="text-lg font-normal opacity-80">초과</span>
          </p>
          <p className="text-sm opacity-80 mt-1">
            (6,100 + 4,200 + 6,800 + 3,500 = 20,600만 원)
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="bg-amber-50 border border-amber-200 rounded-2xl p-5"
        >
          <div className="flex items-center gap-2 mb-2 text-amber-700">
            <AlertCircle className="w-5 h-5" />
            <span className="font-medium">고려사항</span>
          </div>
          <p className="text-sm text-amber-800">
            준비 비용과 시간이 점점 높아지는 부분에 있어서는 모니터링하면서 조율하도록 하겠습니다.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
