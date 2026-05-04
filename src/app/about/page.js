import Link from "next/link";

export default function AboutPage() {
  return (
    <main
      dir="rtl"
      className="h-screen bg-[#2D1B14] text-[#FDFBF7] relative overflow-hidden font-sans flex flex-col"
    >
      {/* خلفية متناغمة */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none opacity-[0.2] saturate-[50%] brightness-[0.7]"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2072')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      ></div>
      <div className="absolute inset-0 z-1 pointer-events-none bg-gradient-to-b from-[#2D1B14]/90 via-[#400000]/20 to-[#2D1B14]/95"></div>

      <div className="relative z-10 flex flex-col h-full">
        
        {/* زر العودة - تم تقليل الهامش */}
        <div className="px-8 py-4">
          <Link href="/" className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors group text-sm">
            <span className="text-xl group-hover:-translate-x-1 transition-transform">➡️</span>
            <span className="font-bold">العودة للرئيسية</span>
          </Link>
        </div>

        {/* Hero Section - تم ضغط المحتوى ليظهر كاملاً */}
        <section className="flex-1 flex flex-col items-center justify-center text-center px-6 pb-6">
          
          <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-md mb-4 shadow-xl border border-white/20">
            <span className="text-3xl">🧪</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-black mb-4 leading-tight">
            عن <span className="text-[#E63946]">المنصة</span>
          </h1>

          <p className="text-lg md:text-xl text-white/80 max-w-3xl leading-relaxed mb-8 font-medium">
            منصة تعليمية حديثة تهدف إلى تقديم محتوى تفاعلي لطلاب المرحلة الابتدائية بأسلوب بسيط ومنظم يساعدهم على فهم الدروس بسهولة وتحقيق أفضل نتائج.
          </p>

          {/* بطاقات المميزات - حجم أصغر لتناسب الشاشة */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl w-full px-4">
            
            <div className="bg-white/5 backdrop-blur-lg p-6 rounded-2xl border border-white/10 hover:bg-white/10 hover:-translate-y-2 transition-all duration-300 group">
              <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">🚀</div>
              <h3 className="text-lg font-bold mb-2 text-[#E63946]">رؤيتنا</h3>
              <p className="text-white/60 text-sm leading-relaxed">تبسيط العلوم وجعل التعلم تجربة لا تُنسى لكل طالب.</p>
            </div>

            <div className="bg-white/5 backdrop-blur-lg p-6 rounded-2xl border border-white/10 hover:bg-white/10 hover:-translate-y-2 transition-all duration-300 group">
              <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">🎮</div>
              <h3 className="text-lg font-bold mb-2 text-[#E63946]">أسلوبنا</h3>
              <p className="text-white/60 text-sm leading-relaxed">تفاعل بصري وأدوات حديثة لضمان وصول المعلومة بعمق وبساطة.</p>
            </div>

            <div className="bg-white/5 backdrop-blur-lg p-6 rounded-2xl border border-white/10 hover:bg-white/10 hover:-translate-y-2 transition-all duration-300 group">
              <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">🏆</div>
              <h3 className="text-lg font-bold mb-2 text-[#E63946]">هدفنا</h3>
              <p className="text-white/60 text-sm leading-relaxed">تحقيق أفضل النتائج وبناء جيل شغوف بالبحث والاستكشاف.</p>
            </div>

          </div>
        </section>

        {/* مساحة سفلية فارغة صغيرة بدلاً من التذييل لضمان التوازن */}
        <div className="h-6"></div>
      </div>
    </main>
  );
}