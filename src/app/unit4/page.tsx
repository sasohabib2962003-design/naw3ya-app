import Link from "next/link";

const lessons = [
  { title: "الدرس الأول", sub: "تغير مظاهر سطح الأرض", icon: "🌅" },
  { title: "الدرس الثاني", sub: "التعرية", icon: "🌬️" },
  { title: "الدرس الثالث", sub: "الزلازل", icon: "📉" },
  { title: "الدرس الرابع", sub: "البراكين", icon: "🌋" },
  { title: "الدرس الخامس", sub: "نتائج تغير مظاهر سطح الأرض", icon: "🗺️" },
];

export default function Unit4Page() {
  return (
    <main
      dir="rtl"
      className="h-screen bg-[#4D3427] text-[#FDFBF7] relative overflow-hidden font-sans flex flex-col"
    >
      {/* الخلفية الحيوية */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.4] saturate-[100%] brightness-[1.1] pointer-events-none"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2070')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      ></div>
      
      <div className="absolute inset-0 z-1 bg-gradient-to-b from-[#600000]/20 via-transparent to-[#2D1B14]/80 pointer-events-none"></div>

      <div className="relative z-10 h-full flex flex-col">
        
        {/* Header */}
        <header className="p-6 flex justify-between items-center shrink-0">
          <Link href="/" className="bg-white/10 backdrop-blur-md px-6 py-2 rounded-full border border-white/20 hover:bg-red-600 transition-all font-bold text-sm shadow-lg">
            🏠 العودة للمنصة
          </Link>
          <h1 className="text-2xl md:text-3xl font-black bg-white/10 backdrop-blur-md px-6 py-2 rounded-2xl border-r-4 border-red-500 shadow-xl">
            دروس <span className="text-red-400">الوحدة الرابعة</span>
          </h1>
        </header>

        {/* توزيع العناصر 2-2-1+الاختبار */}
        <section className="flex-1 w-full max-w-6xl mx-auto flex flex-col justify-center gap-10 md:gap-14 p-4">
          
          {/* الصف الأول */}
          <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-12">
            <LessonItem lesson={lessons[0]} index={0} />
            <LessonItem lesson={lessons[1]} index={1} />
          </div>

          {/* الصف الثاني */}
          <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-12">
            <LessonItem lesson={lessons[2]} index={2} />
            <LessonItem lesson={lessons[3]} index={3} />
          </div>

          {/* الصف الثالث: الدرس الخامس + الاختبار */}
          <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-12">
            <LessonItem lesson={lessons[4]} index={4} />
            
            {/* زر الاختبار بنفس شكل الالتصاق */}
            <Link href="/exam" className="group flex items-center focus:outline-none">
              <div className="relative shrink-0 z-20">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-[#E63946] rounded-full flex items-center justify-center text-3xl md:text-4xl shadow-2xl border-2 border-white/40 group-hover:scale-110 transition-all duration-500">
                  🏆
                </div>
              </div>
              <div className="bg-[#E63946] p-3 md:p-4 rounded-l-2xl rounded-r-none -mr-8 md:-mr-10 pr-10 md:pr-12 w-44 md:w-60 shadow-2xl group-hover:bg-red-500 transition-all border border-white/10">
                <h3 className="text-[10px] md:text-xs font-black text-white/70 mb-1 uppercase">نهاية المغامرة</h3>
                <p className="text-xs md:text-lg font-bold text-white leading-tight">الاختبار النهائي</p>
              </div>
            </Link>
          </div>

        </section>
      </div>
    </main>
  );
}

function LessonItem({ lesson, index }) {
  return (
    <Link href={`/unit4/lesson${index + 1}`} className="group flex items-center focus:outline-none">
      {/* الدائرة - في المقدمة */}
      <div className="relative shrink-0 z-20">
        <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-[#800000] to-[#4A301E] rounded-full flex items-center justify-center text-3xl md:text-4xl shadow-2xl border-2 border-white/40 group-hover:scale-110 group-hover:border-red-500 transition-all duration-500 relative">
          {lesson.icon}
        </div>
        <div className="absolute -top-1 -right-1 w-7 h-7 md:w-8 md:h-8 bg-white text-[#800000] rounded-full flex items-center justify-center font-black text-xs md:text-sm z-30 border-2 border-[#800000]">
          {index + 1}
        </div>
      </div>

      {/* المستطيل - يختفي خلف الدائرة بفضل الـ z-index والـ Margin السالب */}
      <div className="bg-black/40 backdrop-blur-md p-3 md:p-4 rounded-l-2xl rounded-r-none border border-white/10 group-hover:bg-red-900/50 group-hover:border-red-500/50 transition-all -mr-8 md:-mr-10 pr-10 md:pr-12 w-44 md:w-60 shadow-2xl">
        <h3 className="text-[10px] md:text-xs font-black text-red-400 mb-1 uppercase">{lesson.title}</h3>
        <p className="text-xs md:text-lg font-bold text-white leading-tight">{lesson.sub}</p>
      </div>
    </Link>
  );
}