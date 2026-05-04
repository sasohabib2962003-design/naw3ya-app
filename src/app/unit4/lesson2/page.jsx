"use client";

import Link from "next/link";
import React from "react";

export default function Lesson2Page() {
  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#1a0f0a] text-[#FDFBF7] relative overflow-x-hidden font-sans flex flex-col"
    >
      {/* المؤثرات البصرية CSS */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes rain { 0% { transform: translateY(-100vh); } 100% { transform: translateY(100vh); } }
        @keyframes sand { 0% { transform: translateX(100%); opacity: 0; } 50% { opacity: 0.2; } 100% { transform: translateX(-100%); opacity: 0; } }
        @keyframes flow { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
        .rain-drop { position: absolute; width: 1px; height: 50px; background: linear-gradient(to bottom, transparent, #3b82f6); opacity: 0.2; }
        .sand-grain { position: absolute; width: 4px; height: 4px; background: #f59e0b; border-radius: 50%; opacity: 0; }
        .group-water:hover .rain-drop { animation: rain 0.8s linear infinite; }
        .group-wind:hover .sand-grain { animation: sand 1s linear infinite; }
        .lava-text { background: linear-gradient(90deg, #ff4d4d, #f97316, #ff4d4d); background-size: 200% auto; -webkit-background-clip: text; -webkit-text-fill-color: transparent; animation: flow 3s linear infinite; }
      `}} />

      {/* الخلفية العامة */}
      <div 
        className="fixed inset-0 z-0 opacity-[0.15] saturate-[150%] brightness-[0.4] pointer-events-none"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1504198453319-5ce911bafcde?auto=format&fit=crop&q=80&w=2070')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      ></div>

      <div className="relative z-10 flex flex-col max-w-5xl mx-auto w-full px-6 py-12">
        
        {/* Header */}
        <header className="mb-12 flex justify-between items-center">
          <Link href="/unit4" className="group flex items-center gap-2 bg-white/5 backdrop-blur-md px-5 py-2 rounded-full border border-white/10 hover:bg-orange-600 transition-all shadow-xl">
            <span className="group-hover:-translate-x-1 transition-transform text-white font-bold text-sm">➡️ العودة للمسار</span>
          </Link>
          <div className="bg-orange-600/20 px-4 py-1 rounded-lg border border-orange-500/30 text-orange-400 text-[10px] font-black uppercase tracking-widest">
              Geology Lab
          </div>
        </header>

        {/* عنوان الدرس مع الصورة بجانبه (التعديل الجديد) */}
        <section className="mb-16 flex flex-col md:flex-row items-center gap-8 bg-black/50 backdrop-blur-md rounded-[2.5rem] p-8 border-r-8 border-orange-600 shadow-2xl relative overflow-hidden">
          
          {/* النص (العنوان والوصف) */}
          <div className="flex-1 order-2 md:order-1">
            <div className="inline-block bg-orange-600 px-4 py-1 rounded-md text-xs font-bold mb-4 shadow-lg">
              الدرس الثاني
            </div>
            <h1 className="text-4xl md:text-6xl font-black leading-tight text-white">
              عملية <span className="lava-text">التعرية</span>
            </h1>
            <p className="mt-6 text-lg text-white/70 leading-relaxed">
              عملية طبيعية مستمرة تعيد تشكيل كوكبنا، حيث تكتسب الأرض ملامحها الفريدة من خلال حركة الصخور والتربة من مكان لآخر.
            </p>
          </div>

  {/* الصورة بجانب العنوان */}
          <div className="w-full md:w-80 aspect-video md:aspect-square relative rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl order-1 md:order-2 group">
            <img 
              src="/images/التعرية.jpeg" 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              onError={(e) => { e.target.src = 'https://placehold.co/400x400/1a1a1a/white?text=1.jpeg+Not+Found'; }}
              alt="Earth Surface Changes"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"></div>
          </div>

          {/* تأثير توهج خلفي */}
          <div className="absolute top-0 left-0 w-40 h-40 bg-orange-600/10 blur-[60px] rounded-full pointer-events-none"></div>
        </section>

        {/* المحتوى التعليمي */}
        <section className="space-y-12">
          {/* التعريف الرئيسي */}
          <div className="relative overflow-hidden bg-black/60 backdrop-blur-2xl p-10 rounded-[2.5rem] border-2 border-orange-900/20 shadow-2xl text-center">
            <p className="text-2xl md:text-3xl leading-relaxed font-bold italic text-white/90">
              "التعرية هي عملية <span className="text-orange-500 underline decoration-wavy underline-offset-8">نقل</span> التربة والصخور من مكان إلى آخر بفعل القوى الطبيعية."
            </p>
          </div>

          {/* بطاقات العوامل (ماء ورياح) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* دور المياه */}
            <div className="group-water relative h-72 overflow-hidden bg-gradient-to-b from-blue-900/20 to-black rounded-[2.5rem] border border-blue-500/20 group cursor-pointer shadow-xl">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="rain-drop" style={{ left: `${i * 20}%`, animationDelay: `${i * 0.2}s` }}></div>
              ))}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="text-5xl mb-4 transform group-hover:scale-125 transition-transform duration-500">🌊</div>
                <h2 className="text-2xl font-black text-blue-400">دور المياه</h2>
                <p className="text-sm text-blue-100/60 mt-2 leading-relaxed">تعمل المياه الجارية على نحت الأودية العميقة وتغيير مسارات الأنهار عبر آلاف السنين.</p>
              </div>
            </div>

            {/* دور الرياح */}
            <div className="group-wind relative h-72 overflow-hidden bg-gradient-to-b from-orange-900/20 to-black rounded-[2.5rem] border border-orange-500/20 group cursor-pointer shadow-xl">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="sand-grain" style={{ top: `${Math.random() * 100}%`, right: '-10px', animationDelay: `${Math.random()}s` }}></div>
              ))}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="text-5xl mb-4 transform group-hover:rotate-12 transition-transform duration-500">🌬️</div>
                <h2 className="text-2xl font-black text-orange-400">دور الرياح</h2>
                <p className="text-sm text-orange-100/60 mt-2 leading-relaxed">تقوم الرياح القوية بحمل الحبيبات الرملية لبناء الكثبان الصحراوية الشاسعة.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-24 pb-12 flex justify-between items-center border-t border-white/10 pt-12">
            {/* الدرس السابق */}
            <Link 
              href="/unit4/lesson1" 
              className="group flex items-center gap-3 text-gray-400 hover:text-white transition-all font-bold"
            >
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-orange-600 group-hover:text-white transition-all shadow-lg text-xl border border-white/5">
                    ➡️
                </div>
                <span className="text-sm">الدرس السابق</span>
            </Link>

            {/* الدرس التالي */}
            <Link 
              href="/unit4/lesson3" 
              className="group flex items-center gap-3 text-gray-400 hover:text-white transition-all font-bold"
            >
                <span className="text-sm">الدرس التالي</span>
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-orange-600 group-hover:text-white transition-all shadow-lg text-xl border border-white/5">
                    ⬅️
                </div>
            </Link>
        </footer>
      </div>
    </main>
  );
}