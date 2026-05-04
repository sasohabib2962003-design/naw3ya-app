"use client";

import Link from "next/link";
import React from "react";

export default function Lesson3Page() {
  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#1a0f0a] text-[#FDFBF7] relative overflow-x-hidden font-sans flex flex-col"
    >
      {/* الخلفية الجيولوجية */}
      <div 
        className="fixed inset-0 z-0 opacity-[0.2] saturate-[100%] brightness-[0.5] pointer-events-none"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2070')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      ></div>

      {/* تدرج لوني */}
      <div className="fixed inset-0 z-1 bg-gradient-to-b from-[#2D1B14] via-transparent to-[#1a0f0a] pointer-events-none"></div>

      <div className="relative z-10 flex flex-col max-w-5xl mx-auto w-full px-6 py-12">
        
        {/* Header */}
        <header className="mb-12 flex justify-between items-center">
          <Link href="/unit4" className="group flex items-center gap-2 bg-white/5 backdrop-blur-md px-5 py-2 rounded-full border border-white/10 hover:bg-red-600 transition-all shadow-xl">
            <span className="group-hover:-translate-x-1 transition-transform text-white font-bold text-sm">➡️ العودة للمسار</span>
          </Link>
          <div className="bg-red-600/20 px-4 py-1 rounded-lg border border-red-500/30 text-red-400 text-[10px] font-black uppercase tracking-widest">
              Seismic Monitoring Station
          </div>
        </header>

        {/* عنوان الدرس الرئيسي */}
        <section className="mb-16 flex flex-col md:flex-row items-center gap-8 bg-black/50 backdrop-blur-md rounded-[2.5rem] p-8 border-r-8 border-red-600 shadow-2xl relative overflow-hidden">
          <div className="flex-1 order-2 md:order-1">
            <div className="inline-block bg-red-600 px-4 py-1 rounded-md text-[10px] font-bold mb-4 shadow-lg animate-pulse">
              الدرس الثالث
            </div>
            <h1 className="text-4xl md:text-6xl font-black leading-tight text-white">
              ظاهرة <span className="text-red-500">الزلازل</span>
            </h1>
            <p className="mt-6 text-lg text-white/70 leading-relaxed text-justify">
              اهتزازات مفاجئة وسريعة في القشرة الأرضية تنبئنا بقوة الطبيعة الهائلة التي تعمل تحت أقدامنا.
            </p>
          </div>

          <div className="w-full md:w-72 aspect-video md:aspect-square relative rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl order-1 md:order-2">
            <img 
              src="/images/2-1.jpg" 
              className="w-full h-full object-cover"
              alt="صورة الزلازل الرئيسية"
            />
          </div>
        </section>

        {/* المحتوى التعليمي */}
        <section className="space-y-12">
          
          {/* قسم 1: ما هو الزلزال - تم إصلاح توزيع النص والصورة */}
          <div className="bg-black/60 backdrop-blur-xl rounded-[2.5rem] border border-white/5 overflow-hidden shadow-2xl p-4 md:p-8">
             <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="flex-1">
                    <h2 className="text-2xl font-black text-red-400 mb-4 flex items-center gap-3">
                        <span className="text-3xl">📉</span> ما هو الزلزال؟
                    </h2>
                    <p className="text-xl leading-relaxed text-white/90 text-justify">
                        الزلازل هي اهتزازات مفاجئة وسريعة تحدث في القشرة الأرضية نتيجة تحرر طاقة هائلة من باطن الأرض، وتنتقل هذه الطاقة على شكل موجات زلزالية.
                    </p>
                </div>
                {/* تم وضع صورة زلزال بجانب التعريف مباشرة */}
                <div className="w-full md:w-80 h-56 rounded-3xl overflow-hidden border border-white/10 shadow-inner shrink-0">
                    <img 
                        src="/images/زلزال.jpeg" 
                        className="w-full h-full object-cover"
                        alt="صورة توضيحية للزلزال"
                    />
                </div>
             </div>
          </div>

          {/* قسم 2: لماذا تهتز الأرض - صورة جديدة تليق بالموضوع */}
          <div className="bg-black/60 backdrop-blur-xl rounded-[2.5rem] border border-white/5 overflow-hidden shadow-2xl p-4 md:p-8">
             <div className="flex flex-col md:flex-row-reverse items-center gap-8">
                <div className="flex-1">
                    <h2 className="text-2xl font-black text-amber-500 mb-4 flex items-center gap-3">
                        <span className="text-3xl">🧩</span> لماذا تهتز الأرض؟
                    </h2>
                    <p className="text-xl leading-relaxed text-white/90 text-justify">
                        تحدث الزلازل بشكل أساسي بسبب الحركة المستمرة للصفائح الأرضية العملاقة التي تشكل قشرة الأرض، حيث يؤدي احتكاكها أو تصادمها إلى تراكم الضغط ثم انفجاره فجأة.
                    </p>
                </div>
                <div className="w-full md:w-80 h-56 rounded-3xl overflow-hidden border border-white/10 shadow-inner shrink-0">
                    <img 
                        src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=600" 
                        className="w-full h-full object-cover"
                        alt="حركة الصفائح الأرضية"
                    />
                </div>
             </div>
          </div>

          {/* آثار الزلازل - بطاقات نصية مرتبة */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { t: "تشققات أرضية", i: "🕳️", d: "تصدع في القشرة" },
              { t: "تدمير المنشآت", i: "🏚️", d: "انهيار المباني" },
              { t: "تغير التضاريس", i: "🏔️", d: "إعادة تشكيل السطح" }
            ].map((effect, idx) => (
              <div key={idx} className="bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 p-8 hover:border-red-500 transition-all group text-center shadow-xl">
                  <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">{effect.i}</div>
                  <h4 className="font-bold text-xl text-white mb-2">{effect.t}</h4>
                  <p className="text-sm text-gray-400 font-bold uppercase tracking-widest">{effect.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-24 pb-12 flex justify-between items-center border-t border-white/10 pt-12">
            <Link 
              href="/unit4/lesson2" 
              className="group flex items-center gap-3 text-gray-400 hover:text-white transition-all font-bold"
            >
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-red-600 group-hover:text-white transition-all shadow-lg text-xl border border-white/5">
                    ➡️
                </div>
                <span className="text-sm">الدرس السابق</span>
            </Link>

            <Link 
              href="/unit4/lesson4" 
              className="group flex items-center gap-3 text-gray-400 hover:text-white transition-all font-bold"
            >
                <span className="text-sm">الدرس التالي</span>
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-red-600 group-hover:text-white transition-all shadow-lg text-xl border border-white/5">
                    ⬅️
                </div>
            </Link>
        </footer>
      </div>
    </main>
  );
}