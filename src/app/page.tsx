"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

// 슬라이드 컴포넌트들
import TitleSlide from "@/components/slides/TitleSlide";
import AgendaSlide from "@/components/slides/AgendaSlide";
import BirthdayEventKPISlide from "@/components/slides/BirthdayEventKPISlide";
import BirthdayEventChartSlide from "@/components/slides/BirthdayEventChartSlide";
import MarketingIntroSlide from "@/components/slides/MarketingIntroSlide";
import InstagramKPISlide from "@/components/slides/InstagramKPISlide";
import YoutubeKPISlide from "@/components/slides/YoutubeKPISlide";
import OfflineStoreKPISlide from "@/components/slides/OfflineStoreKPISlide";
import OnlineStoreKPISlide from "@/components/slides/OnlineStoreKPISlide";
import RoleIntroSlide from "@/components/slides/RoleIntroSlide";
import RyuDahyeRoleSlide from "@/components/slides/RyuDahyeRoleSlide";
import KimJungyeonRoleSlide from "@/components/slides/KimJungyeonRoleSlide";
import EndingSlide from "@/components/slides/EndingSlide";

const slides = [
  { id: 1, component: TitleSlide, title: "표지" },
  { id: 2, component: AgendaSlide, title: "목차" },
  { id: 3, component: BirthdayEventChartSlide, title: "생일이벤트팀 월별 매출" },
  { id: 4, component: BirthdayEventKPISlide, title: "생일이벤트팀 분기별 KPI" },
  { id: 5, component: MarketingIntroSlide, title: "마케팅팀 소개" },
  { id: 6, component: InstagramKPISlide, title: "인스타그램 KPI" },
  { id: 7, component: YoutubeKPISlide, title: "유튜브 KPI" },
  { id: 8, component: OfflineStoreKPISlide, title: "오프라인 매장 KPI" },
  { id: 9, component: OnlineStoreKPISlide, title: "온라인 매장 KPI" },
  { id: 10, component: RoleIntroSlide, title: "직원 역할 정립" },
  { id: 11, component: RyuDahyeRoleSlide, title: "류다혜 역할" },
  { id: 12, component: KimJungyeonRoleSlide, title: "김정연 역할" },
  { id: 13, component: EndingSlide, title: "마무리" },
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  const goToSlide = useCallback((index: number) => {
    if (index >= 0 && index < slides.length) {
      setDirection(index > currentSlide ? 1 : -1);
      setCurrentSlide(index);
    }
  }, [currentSlide]);

  const nextSlide = useCallback(() => {
    if (currentSlide < slides.length - 1) {
      setDirection(1);
      setCurrentSlide((prev) => prev + 1);
    }
  }, [currentSlide]);

  const prevSlide = useCallback(() => {
    if (currentSlide > 0) {
      setDirection(-1);
      setCurrentSlide((prev) => prev - 1);
    }
  }, [currentSlide]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "Enter") {
        e.preventDefault();
        nextSlide();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prevSlide();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide]);

  const CurrentSlideComponent = slides[currentSlide].component;

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  return (
    <main className="w-screen h-screen bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center p-4 overflow-hidden">
      {/* 슬라이드 컨테이너 */}
      <div className="relative w-full max-w-[1280px] aspect-video bg-white rounded-3xl shadow-2xl overflow-hidden">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 },
            }}
            className="absolute inset-0"
          >
            <CurrentSlideComponent />
          </motion.div>
        </AnimatePresence>

        {/* 네비게이션 버튼 */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 z-10">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
              currentSlide === 0
                ? "bg-gray-100 text-gray-300 cursor-not-allowed"
                : "bg-white text-gray-600 shadow-lg hover:shadow-xl hover:bg-primary-50"
            }`}
          >
            <ChevronLeft className="w-5 h-5" />
          </motion.button>

          {/* 슬라이드 인디케이터 */}
          <div className="flex items-center gap-1.5 px-4 py-2 bg-white/90 backdrop-blur rounded-full shadow-lg">
            {slides.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => goToSlide(index)}
                whileHover={{ scale: 1.2 }}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentSlide
                    ? "bg-gradient-to-r from-primary-500 to-accent-500 w-6"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={nextSlide}
            disabled={currentSlide === slides.length - 1}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
              currentSlide === slides.length - 1
                ? "bg-gray-100 text-gray-300 cursor-not-allowed"
                : "bg-white text-gray-600 shadow-lg hover:shadow-xl hover:bg-primary-50"
            }`}
          >
            <ChevronRight className="w-5 h-5" />
          </motion.button>
        </div>

        {/* 슬라이드 번호 */}
        <div className="absolute top-4 right-6 text-sm text-gray-400 z-10 bg-white/80 backdrop-blur px-3 py-1 rounded-full">
          {currentSlide + 1} / {slides.length}
        </div>
      </div>

      {/* 슬라이드 미리보기 (하단) */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 max-w-4xl overflow-x-auto px-4 py-2 bg-white/50 backdrop-blur rounded-xl">
        {slides.map((slide, index) => (
          <motion.button
            key={slide.id}
            onClick={() => goToSlide(index)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`flex-shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              index === currentSlide
                ? "bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-md"
                : "bg-white text-gray-600 hover:bg-gray-50"
            }`}
          >
            {slide.title}
          </motion.button>
        ))}
      </div>
    </main>
  );
}
