"use client";

import { motion } from "framer-motion";
import { Target, UserCheck, ChevronRight } from "lucide-react";

export default function AgendaSlide() {
  const agendaItems = [
    {
      number: "01",
      title: "팀별 KPI",
      icon: Target,
      items: [
        "생일이벤트팀 KPI",
        "마케팅팀 KPI (인스타그램, 유튜브, 오프라인/온라인 매장)",
      ],
      color: "primary",
    },
    {
      number: "02",
      title: "직원 역할 정립",
      icon: UserCheck,
      items: [
        "생일이벤트팀 류다혜 - 권한 및 책임",
        "마케팅팀 김정연 - 권한 및 책임",
      ],
      color: "accent",
    },
  ];

  return (
    <div className="w-full h-full bg-white flex flex-col p-12">
      {/* 헤더 */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-10"
      >
        <h2 className="text-4xl font-bold text-gray-800">오늘의 안건</h2>
        <div className="w-24 h-1.5 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full mt-3" />
      </motion.div>

      {/* 안건 목록 */}
      <div className="flex-1 grid grid-cols-2 gap-8">
        {agendaItems.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 + index * 0.2 }}
            className={`relative p-8 rounded-3xl border-2 ${
              item.color === "primary"
                ? "border-primary-200 bg-gradient-to-br from-primary-50 to-white"
                : "border-accent-200 bg-gradient-to-br from-accent-50 to-white"
            }`}
          >
            {/* 번호 */}
            <div
              className={`absolute -top-4 -left-4 w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-bold text-white shadow-lg ${
                item.color === "primary"
                  ? "bg-gradient-to-br from-primary-400 to-primary-600"
                  : "bg-gradient-to-br from-accent-400 to-accent-600"
              }`}
            >
              {item.number}
            </div>

            {/* 아이콘 */}
            <div className="flex justify-end mb-4">
              <item.icon
                className={`w-10 h-10 ${
                  item.color === "primary" ? "text-primary-400" : "text-accent-400"
                }`}
              />
            </div>

            {/* 제목 */}
            <h3 className="text-2xl font-bold text-gray-800 mb-6">{item.title}</h3>

            {/* 세부 항목 */}
            <ul className="space-y-3">
              {item.items.map((subItem, subIndex) => (
                <motion.li
                  key={subIndex}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.6 + index * 0.2 + subIndex * 0.1 }}
                  className="flex items-start gap-2 text-gray-600"
                >
                  <ChevronRight
                    className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                      item.color === "primary" ? "text-primary-400" : "text-accent-400"
                    }`}
                  />
                  <span>{subItem}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
