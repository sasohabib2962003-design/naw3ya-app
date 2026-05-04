// src/app/page.js
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 min-h-[80vh]">
      
      {/* التسمية التوضيحية العلوية */}
      <div className="px-8 py-3 rounded-full bg-white/5 text-white/80 text-sm font-bold mb-10 border border-white/10 backdrop-blur-sm">
        استكشف العمليات الطبيعية وتغيرات الأرض 🌋
      </div>

      {/* العنوان الرئيسي */}
      <h2 className="text-5xl md:text-7xl lg:text-8xl font-black mb-10 leading-tight">
        <span className="text-[#FDFBF7] drop-shadow-lg">مرحبًا بك في</span>{" "}
        <span className="text-[#E63946] drop-shadow-lg">الوحدة الرابعة</span>
      </h2>

      {/* الوصف */}
      <p className="text-xl md:text-3xl text-white/80 max-w-5xl leading-relaxed mb-20 font-medium drop-shadow-sm">
        اكتشف كيف تؤدي العمليات الطبيعية مثل <span className="font-bold text-[#E63946]">التعرية والزلازل والبراكين</span> إلى تغيير شكل سطح الأرض.
      </p>

      {/* أزرار الانتقال */}
      <div className="flex flex-col sm:flex-row gap-10">
        <Link
          href="/unit4"
          className="px-20 py-6 rounded-2xl bg-[#600000] text-white text-2xl font-bold shadow-2xl hover:scale-110 hover:bg-[#800000] transition-all duration-300 border border-white/10 text-center"
        >
          ابدأ التعلم الآن
        </Link>

        <Link
          href="/about"
          className="px-20 py-6 rounded-2xl border-2 border-white/30 text-white text-2xl font-bold hover:scale-110 hover:bg-white hover:text-[#600000] transition-all duration-300 shadow-xl text-center"
        >
          تعرف علينا
        </Link>
      </div>

      {/* مساحة جمالية في الأسفل */}
      <div className="h-20"></div>
    </div>
  );
}