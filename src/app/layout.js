import "./globals.css";
import Link from "next/link";

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="bg-[#2D1B14] text-[#FDFBF7] antialiased">
        <main className="min-h-screen relative flex flex-col overflow-x-hidden">
          
          {/* 1. الخلفية الثابتة لكل الموقع */}
          <div 
            className="fixed inset-0 z-0 pointer-events-none opacity-[0.25] saturate-[60%] brightness-[0.8]"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2070')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          ></div>
          <div className="fixed inset-0 z-[1] pointer-events-none bg-gradient-to-b from-[#2D1B14]/80 via-[#2D1B14]/40 to-[#2D1B14]/90"></div>

          {/* 2. الهيدر الثابت بنفس تصميم الصورة بالضبط */}
          <header className="relative z-50 px-8 py-8 w-full">
            <nav className="max-w-7xl mx-auto">
              <div className="bg-gradient-to-r from-[#4A301E] to-[#600000] rounded-3xl shadow-2xl px-10 py-5 flex items-center justify-between border border-white/10 backdrop-blur-md">
                
                {/* الشعار (جهة اليمين) */}
                <div className="group flex items-center gap-4 cursor-pointer">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-md group-hover:rotate-[360deg] transition-all duration-700 shadow-inner">
                    <span className="text-3xl filter drop-shadow-md">🌋</span>
                  </div>
                  <div className="relative">
                    <h1 className="text-2xl md:text-3xl font-black text-white group-hover:text-red-200 transition-colors">
                      منصة العلوم
                    </h1>
                    <div className="absolute bottom-0 left-0 w-0 h-1 bg-red-400 transition-all duration-500 group-hover:w-full rounded-full"></div>
                  </div>
                </div>

                {/* القائمة (جهة اليسار) */}
                <ul className="hidden lg:flex items-center gap-10 text-white font-bold">
                  <li>
                    <Link href="/" className="flex items-center gap-2 hover:text-red-200 transition-all hover:scale-110 group">
                      <span className="text-xl group-hover:animate-bounce">🏠</span>
                      الرئيسية
                    </Link>
                  </li>
                  <li>
                    <Link href="/about" className="flex items-center gap-2 hover:text-red-200 transition-all hover:scale-110 group">
                      <span className="text-xl group-hover:animate-pulse">ℹ️</span>
                      حول المنصة
                    </Link>
                  </li>
                  <li>
                    <Link href="/unit4" className="flex items-center gap-2 hover:text-red-200 transition-all hover:scale-110 group">
                      <span className="text-2xl group-hover:rotate-12 transition-transform">🧪</span>
                      الوحدة الرابعة
                    </Link>
                  </li>
                  <li>
                    <Link href="/exam" className="flex items-center gap-2 hover:text-red-200 transition-all hover:scale-110 group">
                      <span className="text-xl group-hover:scale-125 transition-transform">📝</span>
                      الاختبارات
                    </Link>
                  </li>
                </ul>
              </div>
            </nav>
          </header>

          {/* 3. محتوى الصفحات المتغير (هنا يوضع كود الصفحة الرئيسية أو الدروس) */}
          <div className="relative z-10 flex-1">
            {children}
          </div>

        </main>
      </body>
    </html>
  );
}