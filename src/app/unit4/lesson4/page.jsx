"use client";

import Link from "next/link";

export default function Lesson4Page() {
  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#2D1B14] text-[#FDFBF7] relative overflow-x-hidden font-sans flex flex-col"
    >
      {/* 1. الخلفية */}
      <div 
        className="fixed inset-0 z-0 opacity-[0.2] saturate-[100%] brightness-[0.5] pointer-events-none"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2070')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      ></div>
      <div className="fixed inset-0 z-1 bg-gradient-to-t from-[#4D3427] via-transparent to-[#1a0f0a] pointer-events-none"></div>

      {/* أنميشن التوهج حول الدائرة */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes lava-glow {
          0%, 100% { box-shadow: 0 0 20px #ff4500, inset 0 0 20px #ff4500; }
          50% { box-shadow: 0 0 40px #ff0000, inset 0 0 30px #ff0000; }
        }
        .volcano-window {
          animation: lava-glow 3s infinite;
        }
      `}} />

      <div className="relative z-10 flex flex-col max-w-4xl mx-auto w-full px-6 py-12">
        
        {/* Header */}
        <header className="mb-12 flex justify-between items-center">
          <Link href="/unit4" className="group flex items-center gap-2 bg-white/10 backdrop-blur-md px-5 py-2 rounded-full border border-white/20 hover:bg-red-600 transition-all shadow-xl">
            <span className="group-hover:-translate-x-1 transition-transform text-white font-bold text-sm">➡️ العودة للمسار</span>
          </Link>
          <div className="bg-red-600/20 px-4 py-1 rounded-lg border border-red-500/30 text-red-400 text-xs font-black tracking-widest uppercase">
              مختبر الحمم البركانية
          </div>
        </header>

        {/* عنوان الدرس مع الدائرة اللي جواها صورتك */}
        <section className="mb-16 flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1">
            <div className="inline-block bg-red-600 px-4 py-1 rounded-md text-xs font-bold mb-4 shadow-[0_0_15px_rgba(220,38,38,0.5)] animate-pulse">
              الدرس الرابع
            </div>
            <h1 className="text-5xl md:text-7xl font-black leading-tight border-r-8 border-red-600 pr-6 py-2 bg-black/30 backdrop-blur-md rounded-l-3xl shadow-2xl">
               ظاهرة <span className="text-red-500 italic">البراكين</span>
            </h1>
          </div>

          {/* الدائرة اللي طلبتيها - جواها صورة "حمم بركانية" */}
          <div className="volcano-window w-56 h-56 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-red-600 shadow-2xl relative">
            <img 
              src="/images/حمم بركانية.webp" 
              alt="حمم بركانية"
              className="w-full h-full object-cover scale-110 hover:scale-125 transition-transform duration-700"
            />
            {/* طبقة لونية خفيفة فوق الصورة لتعزيز شكل الحمم */}
            <div className="absolute inset-0 bg-gradient-to-t from-red-600/20 to-transparent pointer-events-none"></div>
          </div>
        </section>

        {/* كارت التعريف */}
        <section className="space-y-12">
          <div className="group relative bg-black/60 backdrop-blur-2xl p-8 rounded-[2.5rem] border border-red-500/20 shadow-2xl overflow-hidden">
            <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
              <div className="text-7xl animate-bounce">🌋</div>
              <div className="flex-1">
                <h2 className="text-3xl font-black text-red-400 mb-4">ما هي البراكين؟</h2>
                <p className="text-xl leading-relaxed font-medium text-white/90">
                   البراكين هي فتحات عملاقة في القشرة الأرضية، تعمل كصمامات أمان، تخرج منها <span className="text-red-500 font-bold underline decoration-red-500 decoration-2 underline-offset-4">المواد المنصهرة (الحمم)</span> والغازات والأبخرة الحارة من أعماق الأرض.
                </p>
              </div>
            </div>
          </div>

          {/* الفوائد */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { t: "بناء الجزر", i: "🏝️", d: "خلق يابسة جديدة" },
              { t: "تربة غنية", i: "🌋", d: "معادن مغذية للزرع" },
              { t: "ينابيع حارة", i: "🧖‍♂️", d: "سياحة وعلاج" }
            ].map((effect, idx) => (
              <div key={idx} className="bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/10 hover:bg-red-600/10 transition-all flex flex-col items-center text-center group">
                <div className="text-5xl mb-4 group-hover:scale-125 transition-transform duration-500">{effect.i}</div>
                <h4 className="font-bold text-xl text-white mb-2">{effect.t}</h4>
                <p className="text-xs text-red-400 font-bold uppercase tracking-widest">{effect.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-24 pb-12 flex justify-between items-center border-t border-white/10 pt-12">
            <Link href="/unit4/lesson3" className="group flex items-center gap-3 text-gray-400 hover:text-white transition-all font-bold">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-red-600 group-hover:text-white transition-all shadow-lg text-xl border border-white/5">➡️</div>
                <span className="text-sm">الدرس السابق</span>
            </Link>
            <Link href="/unit4/lesson5" className="group flex items-center gap-3 text-gray-400 hover:text-white transition-all font-bold">
                <span className="text-sm">الدرس الأخير</span>
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-red-600 group-hover:text-white transition-all shadow-lg text-xl border border-white/5">⬅️</div>
            </Link>
        </footer>
      </div>
    </main>
  );
}