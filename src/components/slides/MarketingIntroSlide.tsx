"use client";

import { motion } from "framer-motion";
import { Megaphone, Users, AlertCircle, Instagram, Youtube, Store, Globe } from "lucide-react";
import { teamMembers } from "@/data/meetingData";

export default function MarketingIntroSlide() {
  const channels = [
    { icon: Instagram, name: "인스타그램", color: "from-pink-500 to-purple-500" },
    { icon: Youtube, name: "유튜브", color: "from-red-500 to-red-600" },
    { icon: Store, name: "오프라인 매장", color: "from-blue-500 to-blue-600" },
    { icon: Globe, name: "온라인 매장", color: "from-green-500 to-teal-500" },
  ];

  return (
    <div className="w-full h-full bg-gradient-to-br from-accent-50 via-white to-primary-50 flex flex-col p-10">
      {/* 헤더 */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between mb-8"
      >
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent-400 to-accent-600 flex items-center justify-center shadow-lg">
            <Megaphone className="w-7 h-7 text-white" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-800">마케팅팀 KPI</h2>
            <p className="text-gray-500 text-sm">채널별 성과 목표</p>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-accent-100 px-4 py-2 rounded-full">
          <Users className="w-4 h-4 text-accent-600" />
          <span className="text-accent-700 text-sm font-medium">
            {teamMembers.marketingTeam.join(", ")}
          </span>
        </div>
      </motion.div>

      {/* 고려사항 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-8"
      >
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-amber-800 font-medium mb-1">고려사항</p>
            <p className="text-sm text-amber-700">
              마케팅 특성상 다양한 변화에 발맞춰 전략이 시시각각 조정되는 경우가 많아 해당 변수들을 제외하고
              일부 조건들로만 설정하였습니다.
              <br />
              성과가 높아 성과급이 지급되어야 한다고 생각하는 경우 임원진 회의를 통해 발의하도록 하겠습니다.
            </p>
          </div>
        </div>
      </motion.div>

      {/* 채널 카드 */}
      <div className="flex-1 grid grid-cols-4 gap-6">
        {channels.map((channel, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
            whileHover={{ scale: 1.03, y: -5 }}
            className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100 flex flex-col items-center justify-center cursor-pointer"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.4, delay: 0.5 + index * 0.1, type: "spring" }}
              className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${channel.color} flex items-center justify-center mb-4 shadow-lg`}
            >
              <channel.icon className="w-10 h-10 text-white" />
            </motion.div>
            <h3 className="text-xl font-bold text-gray-800">{channel.name}</h3>
          </motion.div>
        ))}
      </div>

      {/* 하단 안내 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="text-center text-gray-400 text-sm mt-6"
      >
        각 채널별 상세 KPI는 다음 슬라이드에서 확인하세요
      </motion.div>
    </div>
  );
}
