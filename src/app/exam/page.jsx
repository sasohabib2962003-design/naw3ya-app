"use client"; // ضروري لاستخدام الحالة والتفاعل
import { useState } from "react";
import Link from "next/link";

const quizData = [
  { id: 1, question: "ما هي العملية الطبيعية التي تنقل الصخور من مكان لآخر؟", options: ["التجوية", "التعرية", "الترسيب", "الزلازل"], correct: "التعرية" },
  { id: 2, question: "أي من العوامل التالية يعد المسؤول عن تكوين الكثبان الرملية؟", options: ["المياه الجارية", "الرياح", "البراكين", "الصفائح الأرضية"], correct: "الرياح" },
  { id: 3, question: "تحدث الزلازل نتيجة اهتزازات مفاجئة في:", options: ["الغلاف الجوي", "القشرة الأرضية", "سطح المحيط", "لب الأرض"], correct: "القشرة الأرضية" },
  { id: 4, question: "تخرج الحمم البركانية والغازات من فتحات تسمى:", options: ["الصدوع", "الفوهات", "الأودية", "السهول"], correct: "الفوهات" },
  { id: 5, question: "تساعد المياه الجارية بشكل أساسي في نحت وتشكيل:", options: ["الأودية", "الكثبان", "الغابات", "المباني"], correct: "الأودية" },
  { id: 6, question: "ماذا يسمى اندفاع المواد المنصهرة من باطن الأرض؟", options: ["إعصار", "زلزال", "بركان", "فيضان"], correct: "بركان" },
  { id: 7, question: "أي مما يلي يعد من الآثار المدمرة للزلازل؟", options: ["تكوين السهول", "تشققات الأرض", "هطول الأمطار", "نمو النباتات"], correct: "تشققات الأرض" },
  { id: 8, question: "تؤدي البراكين أحياناً إلى تكوين معالم جديدة مثل:", options: ["الجزر والجبال", "الأنهار الجليدية", "الرياح القوية", "الخسوف"], correct: "الجزر والجبال" },
  { id: 9, question: "فهم تغيرات سطح الأرض يساعد الإنسان على:", options: ["زيادة الزلازل", "تجاهل البيئة", "تقليل المخاطر", "تغيير المناخ"], correct: "تقليل المخاطر" },
  { id: 10, question: "تسمى المواد المنصهرة قبل خروجها من فوهة البركان بـ:", options: ["اللافا", "الصهارة (Magma)", "الرماد", "البخار"], correct: "الصهارة (Magma)" },
];

export default function ExamPage() {
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const handleSelect = (qId, option) => {
    if (isSubmitted) return; // منع التغيير بعد الإرسال
    setSelectedAnswers({ ...selectedAnswers, [qId]: option });
  };

  const handleSubmit = () => {
    let totalScore = 0;
    quizData.forEach((q) => {
      if (selectedAnswers[q.id] === q.correct) totalScore++;
    });
    setScore(totalScore);
    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" }); // العودة للأعلى لرؤية النتيجة
  };

  const getResultMessage = () => {
    if (score === 10) return { text: "أنت بطل الجيولوجيا! درجة كاملة 🏆", color: "text-yellow-400" };
    if (score >= 7) return { text: "أداء رائع جداً، استمر يا بطل! ⭐", color: "text-green-400" };
    return { text: "محاولة جيدة، راجع الدروس وحاول مرة أخرى 📚", color: "text-orange-400" };
  };

  return (
    <main dir="rtl" className="min-h-screen bg-[#1a110d] text-[#FDFBF7] font-sans pb-20 relative">
      {/* الخلفية */}
      <div className="fixed inset-0 z-0 opacity-20 pointer-events-none bg-[url('https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?q=80&w=2070')] bg-cover bg-center"></div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 py-12">
        <header className="text-center mb-16">
          <div className="inline-block bg-yellow-500 text-black px-6 py-1 rounded-full text-sm font-black mb-4 animate-bounce shadow-xl">
            تحدي الأبطال ⚡
          </div>
          <h1 className="text-4xl md:text-6xl font-black mb-4 bg-gradient-to-r from-white via-yellow-200 to-white bg-clip-text text-transparent italic">
            الاختبار النهائي
          </h1>
          
          {/* لوحة النتيجة التفاعلية */}
          {isSubmitted && (
            <div className="mt-8 p-6 bg-white/10 backdrop-blur-2xl rounded-3xl border-2 border-yellow-500/50 animate-[scaleIn_0.5s_ease-out]">
              <div className="text-5xl mb-2">📊</div>
              <h2 className={`text-2xl font-black mb-2 ${getResultMessage().color}`}>
                {getResultMessage().text}
              </h2>
              <p className="text-4xl font-bold">نتيجتك: {score} من 10</p>
            </div>
          )}
        </header>

        <div className="space-y-10">
          {quizData.map((q, i) => (
            <section key={q.id} className="bg-white/5 backdrop-blur-md rounded-[2rem] border border-white/10 p-8 shadow-2xl transition-all">
              <div className="flex items-center gap-4 mb-8">
                <span className="w-10 h-10 rounded-xl bg-yellow-500 flex items-center justify-center text-black font-black shadow-lg">
                  {i + 1}
                </span>
                <h2 className="text-xl font-bold text-white">{q.question}</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {q.options.map((option, idx) => {
                  // منطق الألوان بعد الإرسال
                  let statusClass = "border-white/5 bg-black/40";
                  if (isSubmitted) {
                    if (option === q.correct) statusClass = "border-green-500 bg-green-500/20 text-green-400";
                    else if (selectedAnswers[q.id] === option) statusClass = "border-red-500 bg-red-500/20 text-red-400";
                  } else if (selectedAnswers[q.id] === option) {
                    statusClass = "border-yellow-500 bg-yellow-500/10 text-yellow-400";
                  }

                  return (
                    <button
                      key={idx}
                      disabled={isSubmitted}
                      onClick={() => handleSelect(q.id, option)}
                      className={`p-4 rounded-2xl border-2 text-right transition-all flex items-center gap-3 ${statusClass} ${!isSubmitted && "hover:border-yellow-500/50 hover:translate-x-[-5px]"}`}
                    >
                      <div className={`w-4 h-4 rounded-full border-2 ${selectedAnswers[q.id] === option ? 'bg-yellow-500 border-yellow-500' : 'border-gray-500'}`}></div>
                      {option}
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        {!isSubmitted ? (
          <div className="mt-20 text-center">
            <button 
              onClick={handleSubmit}
              className="group relative bg-yellow-500 text-black px-20 py-5 rounded-3xl font-black text-2xl shadow-2xl hover:scale-105 active:scale-95 transition-all"
            >
              إرسال الإجابات 🚀
            </button>
          </div>
        ) : (
          <div className="mt-20 text-center animate-bounce">
             <button 
              onClick={() => window.location.reload()} 
              className="bg-white/10 hover:bg-white/20 text-white px-10 py-4 rounded-2xl font-bold border border-white/20 transition-all"
            >
              🔄 إعادة المحاولة
            </button>
          </div>
        )}
      </div>

      <style jsx global>{`
        @keyframes scaleIn {
          from { transform: scale(0.8); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </main>
  );
}