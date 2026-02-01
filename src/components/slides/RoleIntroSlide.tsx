"use client";

import { motion } from "framer-motion";
import { UserCheck, Shield, FileText, Users } from "lucide-react";

export default function RoleIntroSlide() {
  const roles = [
    {
      name: "류다혜",
      team: "생일이벤트팀",
      icon: "🎂",
      color: "from-primary-400 to-primary-600",
      bgColor: "bg-primary-50",
      borderColor: "border-primary-200",
    },
    {
      name: "김정연",
      team: "마케팅팀",
      icon: "📢",
      color: "from-accent-400 to-accent-600",
      bgColor: "bg-accent-50",
      borderColor: "border-accent-200",
    },
  ];

  return (
    <div className="w-full h-full bg-gradient-to-br from-violet-50 via-white to-indigo-50 flex flex-col p-10">
      {/* 헤더 */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-4 mb-8"
      >
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg">
          <UserCheck className="w-7 h-7 text-white" />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-gray-800">안건 2. 직원 역할 정립</h2>
          <p className="text-gray-500">권한 및 책임 명확화</p>
        </div>
      </motion.div>

      {/* 목적 설명 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="grid grid-cols-3 gap-4 mb-8"
      >
        <div className="bg-white rounded-xl p-5 shadow-md border border-violet-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-violet-100 flex items-center justify-center">
            <Shield className="w-6 h-6 text-violet-600" />
          </div>
          <div>
            <p className="font-bold text-gray-800">권한 명확화</p>
            <p className="text-sm text-gray-500">업무 범위 정의</p>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-md border border-indigo-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center">
            <FileText className="w-6 h-6 text-indigo-600" />
          </div>
          <div>
            <p className="font-bold text-gray-800">보고 체계</p>
            <p className="text-sm text-gray-500">커뮤니케이션 라인</p>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-md border border-purple-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center">
            <Users className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <p className="font-bold text-gray-800">책임 정립</p>
            <p className="text-sm text-gray-500">주요 담당 업무</p>
          </div>
        </div>
      </motion.div>

      {/* 대상자 카드 */}
      <div className="flex-1 grid grid-cols-2 gap-8">
        {roles.map((role, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 + index * 0.2 }}
            whileHover={{ scale: 1.02, y: -5 }}
            className={`${role.bgColor} ${role.borderColor} border-2 rounded-3xl p-8 flex flex-col items-center justify-center cursor-pointer transition-shadow hover:shadow-xl`}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.4, delay: 0.6 + index * 0.2, type: "spring" }}
              className="text-6xl mb-4"
            >
              {role.icon}
            </motion.div>
            <div className={`text-3xl font-bold bg-gradient-to-r ${role.color} bg-clip-text text-transparent mb-2`}>
              {role.name}
            </div>
            <div className="text-lg text-gray-600">{role.team}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
