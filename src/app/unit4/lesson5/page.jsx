"use client";

import Link from "next/link";
import React from "react";

export default function Lesson5Page() {
  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#09090b] text-white relative overflow-x-hidden font-sans flex flex-col"
    >
      {/* الخلفية */}
      <div className="fixed inset-0 bg-gradient-to-b from-[#111827] via-[#0f172a] to-black z-0"></div>

      <div className="relative z-10 flex flex-col max-w-5xl mx-auto w-full px-6 py-12">
        {/* رأس الصفحة */}
        <nav className="mb-12 flex flex-wrap justify-between items-center gap-4">
          <Link
            href="/unit4"
            className="group flex items-center gap-2 bg-white/10 backdrop-blur-md px-6 py-2 rounded-full border border-white/20 hover:bg-red-600 transition-all shadow-xl"
          >
            <span className="group-hover:-translate-x-1 transition-transform text-white">
              ➡️
            </span>
            <span className="font-bold text-sm text-white">
              العودة للدروس
            </span>
          </Link>

          <div className="bg-blue-600/20 px-4 py-1 rounded-lg border border-blue-500/30 text-blue-400 text-xs font-black tracking-widest uppercase">
            الوحدة الرابعة: الدرس الخامس
          </div>
        </nav>

        {/* عنوان الدرس */}
        <section className="mb-16">
          <h1 className="text-4xl md:text-6xl font-black leading-tight border-r-8 border-[#E63946] pr-6 py-3 bg-white/5 backdrop-blur-sm rounded-l-3xl shadow-2xl">
            نتائج تغير <br />
            <span className="text-[#E63946]">مظاهر سطح الأرض</span>
          </h1>

          <p className="mt-6 text-xl text-white/70 max-w-3xl leading-relaxed">
            في هذا الدرس، سنتعرف على المعالم الجديدة التي تتكون نتيجة العمليات
            المختلفة مثل التعرية، الترسيب، الزلازل، والبراكين.
          </p>
        </section>

        {/* المحتوى التعليمي */}
        <section className="space-y-12">
          {/* التعرية والترسيب */}
          <div className="bg-black/40 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/10 shadow-2xl">
            <h2 className="text-2xl font-black text-blue-400 mb-6 flex items-center gap-3">
              <span className="text-3xl">🌊</span>
              أولاً: التضاريس الناتجة عن التعرية والترسيب
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white/5 p-6 rounded-2xl border border-white/5 hover:border-blue-500/50 transition-all">
                <h3 className="text-xl font-bold mb-2 underline decoration-blue-500">
                  الدلتا (Delta)
                </h3>
                <p className="text-white/80">
                  تتكون عند مصبات الأنهار نتيجة ترسيب الرواسب التي يحملها النهر.
                </p>
              </div>

              <div className="bg-white/5 p-6 rounded-2xl border border-white/5 hover:border-blue-500/50 transition-all">
                <h3 className="text-xl font-bold mb-2 underline decoration-blue-500">
                  الأخاديد (Canyons)
                </h3>
                <p className="text-white/80">
                  تتكون نتيجة تدفق المياه لفترات طويلة جداً مما يؤدي إلى نحت
                  الصخور.
                </p>
              </div>
            </div>
          </div>

          {/* الزلازل والبراكين */}
          <div className="bg-black/40 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/10 shadow-2xl">
            <h2 className="text-2xl font-black text-red-400 mb-6 flex items-center gap-3">
              <span className="text-3xl">🌋</span>
              ثانياً: التضاريس الناتجة عن الزلازل والبراكين
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white/5 p-6 rounded-2xl border border-white/5 hover:border-red-500/50 transition-all">
                <h3 className="text-xl font-bold mb-2 underline decoration-red-500">
                  الجبال البركانية
                </h3>
                <p className="text-white/80">
                  تتكون نتيجة خروج المواد المنصهرة من باطن الأرض وتراكمها.
                </p>
              </div>

              <div className="bg-white/5 p-6 rounded-2xl border border-white/5 hover:border-red-500/50 transition-all">
                <h3 className="text-xl font-bold mb-2 underline decoration-red-500">
                  الصدوع والشقوق الأرضية
                </h3>
                <p className="text-white/80">
                  تنتج عن حركة الصفائح الأرضية أثناء الزلازل.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* التذييل */}
        <footer className="mt-24 pb-12 flex justify-start items-center border-t border-white/10 pt-12">
          <Link
            href="/unit4/lesson4"
            className="group flex items-center gap-3 text-gray-400 hover:text-white transition-all font-bold"
          >
            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-red-600 group-hover:text-white transition-all shadow-lg text-lg">
              ➡️
            </div>
            <span className="text-sm">الدرس السابق</span>
          </Link>
        </footer>
      </div>
    </main>
  );
}