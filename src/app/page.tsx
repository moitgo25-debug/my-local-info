import Link from "next/link";
import { items, lastUpdate, source } from "../../public/data/local-info.json";

interface InfoItem {
  id: number;
  name: string;
  category: "행사" | "혜택";
  startDate: string;
  endDate: string;
  location: string;
  target: string;
  summary: string;
  link: string;
}

export default function Home() {
  const infoItems = items as InfoItem[];
  const events = infoItems.filter((item) => item.category === "행사");
  const subsidies = infoItems.filter((item) => item.category === "혜택");

  return (
    <div className="min-h-screen bg-[#FFFBF0] text-[#4A3428] font-sans selection:bg-[#FEEBC8]">
      {/* 1. 상단 헤더 */}
      <header className="bg-white border-b border-[#F3E5D8] sticky top-0 z-10 shadow-sm">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-[#D97706] tracking-tight">
            성남시 생활 정보 ✨
          </h1>
          <div className="hidden sm:block text-sm text-[#8B5E3C] font-medium">
            매일 업데이트되는 동네 소식
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8 space-y-12">
        {/* 2. 이번 달 행사/축제 */}
        <section>
          <div className="flex items-center gap-2 mb-6 border-b-2 border-[#FFE4A1] pb-2 w-fit">
            <span className="text-2xl">🌸</span>
            <h2 className="text-xl font-bold">이번 달 행사 / 축제</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((item) => (
              <Card key={item.id} item={item} />
            ))}
          </div>
        </section>

        {/* 3. 지원금/혜택 정보 */}
        <section>
          <div className="flex items-center gap-2 mb-6 border-b-2 border-[#BEDCFF] pb-2 w-fit">
            <span className="text-2xl">💰</span>
            <h2 className="text-xl font-bold">지원금 / 혜택 정보</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {subsidies.map((item) => (
              <Card key={item.id} item={item} />
            ))}
          </div>
        </section>
      </main>

      {/* 4. 하단 푸터 */}
      <footer className="bg-[#5D4037] text-[#EFEBE9] mt-20 py-10">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-2">
          <p className="text-sm opacity-80">
            데이터 출처: <span className="font-semibold underline underline-offset-4">{source}</span>
          </p>
          <p className="text-xs opacity-60">
            마지막 업데이트: {lastUpdate}
          </p>
          <p className="pt-4 text-xs opacity-40 italic">
            © 2026 우리 동네 생활 정보. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

function Card({ item }: { item: InfoItem }) {
  const isEvent = item.category === "행사";
  
  return (
    <div className="group bg-white rounded-2xl p-5 shadow-md border border-[#F3E5D8] hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="flex flex-col h-full">
        <div className="flex justify-between items-start mb-3">
          <span className={`text-xs font-bold px-2 py-1 rounded-full ${
            isEvent ? "bg-[#FFF4E5] text-[#D97706]" : "bg-[#EBF5FF] text-[#2563EB]"
          }`}>
            {item.category}
          </span>
          <span className="text-xs text-[#A1887F]">{item.startDate}</span>
        </div>
        
        <h3 className="text-lg font-bold mb-2 group-hover:text-[#D97706] transition-colors line-clamp-2">
          {item.name}
        </h3>
        
        <p className="text-sm text-[#795548] line-clamp-3 mb-4 flex-grow">
          {item.summary}
        </p>
        
        <div className="space-y-2 pt-4 border-t border-[#F3E5D8]">
          <div className="flex items-center gap-2 text-xs text-[#8B5E3C]">
            <span className="opacity-70">📍 장소:</span>
            <span className="font-semibold">{item.location}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-[#8B5E3C]">
            <span className="opacity-70">👤 대상:</span>
            <span className="font-semibold">{item.target}</span>
          </div>
        </div>
        
        <Link 
          href={item.link}
          className="mt-5 block w-full text-center py-2.5 rounded-xl bg-[#F5F5F5] group-hover:bg-[#D97706] group-hover:text-white text-sm font-bold transition-all"
        >
          자세히 보기
        </Link>
      </div>
    </div>
  );
}
