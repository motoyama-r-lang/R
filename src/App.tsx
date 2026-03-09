/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { 
  Flame, 
  Briefcase, 
  User, 
  Utensils, 
  Sparkles, 
  ChevronRight,
  MapPin,
  Calendar,
  Heart
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Initialize Gemini
const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export default function App() {
  const [recommendation, setRecommendation] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'profile' | 'yakiniku'>('profile');

  const getRecommendation = async () => {
    setLoading(true);
    try {
      const model = "gemini-3-flash-preview";
      const prompt = "あなたは焼肉の達人です。社会人2年目の本山さんに、今日の仕事の疲れを癒やす最高の焼肉の部位や食べ方を1つ提案してください。情熱的でフレンドリーなトーンで、短く200文字以内でお願いします。";
      
      const response = await genAI.models.generateContent({
        model: model,
        contents: prompt,
      });
      
      setRecommendation(response.text || "エラーが発生しました。");
    } catch (error) {
      console.error("Gemini Error:", error);
      setRecommendation("焼肉の神様が少し休憩中のようです。また後で試してみてね！");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#1A1A1A] font-sans selection:bg-orange-100 selection:text-orange-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-black/5 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center text-white">
            <Flame size={18} />
          </div>
          <span className="font-bold tracking-tight text-lg">Motoyama.hub</span>
        </div>
        <div className="flex gap-6 text-sm font-medium">
          <button 
            onClick={() => setActiveTab('profile')}
            className={`transition-colors ${activeTab === 'profile' ? 'text-orange-600' : 'text-gray-400 hover:text-gray-600'}`}
          >
            Profile
          </button>
          <button 
            onClick={() => setActiveTab('yakiniku')}
            className={`transition-colors ${activeTab === 'yakiniku' ? 'text-orange-600' : 'text-gray-400 hover:text-gray-600'}`}
          >
            Yakiniku
          </button>
        </div>
      </nav>

      <main className="pt-24 pb-20 px-6 max-w-2xl mx-auto">
        <AnimatePresence mode="wait">
          {activeTab === 'profile' ? (
            <motion.div
              key="profile"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              className="space-y-12"
            >
              {/* Hero Section */}
              <section className="space-y-6">
                <div className="relative inline-block">
                  <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-orange-400 to-red-500 overflow-hidden shadow-2xl shadow-orange-200">
                    <img 
                      src="https://picsum.photos/seed/motoyama/400/400" 
                      alt="Profile" 
                      className="w-full h-full object-cover mix-blend-overlay opacity-80"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="absolute -bottom-2 -right-2 bg-white p-2 rounded-xl shadow-lg border border-black/5">
                    <Briefcase size={20} className="text-orange-500" />
                  </div>
                </div>

                <div className="space-y-2">
                  <h1 className="text-5xl font-bold tracking-tight leading-tight">
                    本山です。
                  </h1>
                  <p className="text-xl text-gray-500 font-medium">
                    社会人二年目、成長の真っ只中。
                  </p>
                </div>
              </section>

              {/* Info Cards */}
              <section className="grid grid-cols-1 gap-4">
                <div className="p-6 bg-white rounded-3xl border border-black/5 shadow-sm hover:shadow-md transition-shadow group">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Current Status</p>
                      <h3 className="text-xl font-semibold">社会人 2年目</h3>
                      <p className="text-gray-500 text-sm leading-relaxed">
                        1年目の基礎を終え、より専門的なスキルと責任を持って日々の業務に邁進しています。
                      </p>
                    </div>
                    <Calendar className="text-orange-500 opacity-20 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>

                <div className="p-6 bg-white rounded-3xl border border-black/5 shadow-sm hover:shadow-md transition-shadow group">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Passion</p>
                      <h3 className="text-xl font-semibold">好きな食べ物は焼肉</h3>
                      <p className="text-gray-500 text-sm leading-relaxed">
                        週末の焼肉は、一週間の疲れをリセットし、次への活力を生み出す最高の儀式です。
                      </p>
                    </div>
                    <Heart className="text-red-500 opacity-20 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              </section>

              {/* Action Button */}
              <button 
                onClick={() => setActiveTab('yakiniku')}
                className="w-full py-5 bg-[#1A1A1A] text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-orange-600 transition-all active:scale-[0.98]"
              >
                焼肉モードへ <ChevronRight size={20} />
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="yakiniku"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              className="space-y-8"
            >
              <div className="space-y-2">
                <h2 className="text-4xl font-bold tracking-tight">Yakiniku Concierge</h2>
                <p className="text-gray-500">AIが本山さんのために最高の部位を提案します。</p>
              </div>

              <div className="relative aspect-video rounded-3xl overflow-hidden shadow-xl group">
                <img 
                  src="https://picsum.photos/seed/yakiniku/800/450" 
                  alt="Sizzling Meat" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                  <div className="text-white space-y-1">
                    <p className="text-sm font-medium opacity-80">Today's Mood</p>
                    <p className="text-2xl font-bold italic">"Sizzle your way to success."</p>
                  </div>
                </div>
              </div>

              <div className="bg-orange-50 rounded-3xl p-8 border border-orange-100 space-y-6">
                <div className="flex items-center gap-3 text-orange-600">
                  <Sparkles size={24} />
                  <span className="font-bold text-lg">AI Recommendation</span>
                </div>

                <div className="min-h-[100px] flex items-center justify-center">
                  {loading ? (
                    <div className="flex flex-col items-center gap-4">
                      <div className="w-10 h-10 border-4 border-orange-500/20 border-t-orange-500 rounded-full animate-spin" />
                      <p className="text-orange-600 font-medium animate-pulse">炭火を準備中...</p>
                    </div>
                  ) : recommendation ? (
                    <motion.p 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-lg leading-relaxed text-gray-800 font-medium"
                    >
                      {recommendation}
                    </motion.p>
                  ) : (
                    <p className="text-gray-400 italic">ボタンを押して、今日の提案を受け取ろう！</p>
                  )}
                </div>

                <button 
                  onClick={getRecommendation}
                  disabled={loading}
                  className="w-full py-4 bg-orange-500 text-white rounded-xl font-bold shadow-lg shadow-orange-200 hover:bg-orange-600 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  <Utensils size={20} />
                  提案をもらう
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-white border border-black/5 rounded-2xl flex items-center gap-3">
                  <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center text-red-600">
                    <Flame size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-bold uppercase">Favorite</p>
                    <p className="font-bold">カルビ</p>
                  </div>
                </div>
                <div className="p-4 bg-white border border-black/5 rounded-2xl flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-bold uppercase">Area</p>
                    <p className="font-bold">都内某所</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="fixed bottom-0 w-full bg-white/80 backdrop-blur-md border-t border-black/5 px-6 py-4">
        <p className="text-center text-xs text-gray-400 font-medium tracking-widest uppercase">
          © 2026 Motoyama Professional & Yakiniku Hub
        </p>
      </footer>
    </div>
  );
}
