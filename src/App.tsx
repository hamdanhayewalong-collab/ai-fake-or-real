import React, { useState } from 'react';
import { 
  Sparkles, 
  Tv, 
  Layers, 
  Monitor, 
  HelpCircle, 
  Code, 
  ChevronRight, 
  BookOpen, 
  Activity, 
  ShieldCheck, 
  TrendingUp,
  FileText,
  Search,
  ExternalLink,
  Laptop
} from 'lucide-react';
import { AppState, StoryboardStep, MockVideo } from './types';
import { MOCK_VIDEOS } from './data/mockVideos';
import { STORYBOARD_STEPS } from './data/storyboardSteps';
import PhoneSimulator from './components/PhoneSimulator';
import StoryboardView from './components/StoryboardView';
import BusinessCanvas from './components/BusinessCanvas';

export default function App() {
  const [currentTab, setCurrentTab] = useState<'storyboard' | 'canvas'>('storyboard');
  const [simulatorState, setSimulatorState] = useState<AppState>(AppState.SPLASH);
  const [selectedVideo, setSelectedVideo] = useState<MockVideo>(MOCK_VIDEOS[0]);
  const [activeStepId, setActiveStepId] = useState<number>(1);
  const [storyboardFilter, setStoryboardFilter] = useState<string>('all');

  const handleStepSelect = (step: StoryboardStep) => {
    setActiveStepId(step.id);
    setSimulatorState(step.targetState);
    
    // Auto-update sample video selection if state requires it
    if (step.targetState === AppState.MEDIA_SELECTED || step.targetState === AppState.SUCCESS_CONFIRM || step.targetState === AppState.DEEP_DIVE) {
      // Keep selected video or default to first AI sample
      if (!selectedVideo) {
        setSelectedVideo(MOCK_VIDEOS[0]);
      }
    }
  };

  const handleVideoSelectFromSimulator = (video: MockVideo) => {
    setSelectedVideo(video);
  };

  const handleSimulatorStateChange = (newState: AppState) => {
    setSimulatorState(newState);
    
    // Sync back active step ID in storyboard when user interacts inside the phone
    const matchingStep = STORYBOARD_STEPS.find(s => s.targetState === newState);
    if (matchingStep) {
      setActiveStepId(matchingStep.id);
    }
  };

  // Filter steps based on phase selector
  const filteredSteps = STORYBOARD_STEPS.filter(step => {
    if (storyboardFilter === 'all') return true;
    if (storyboardFilter === 'phase1') return step.phase.includes('Phase 1');
    if (storyboardFilter === 'phase2') return step.phase.includes('Phase 2');
    if (storyboardFilter === 'phase3') return step.phase.includes('Phase 3');
    if (storyboardFilter === 'phase4') return step.phase.includes('Phase 4');
    return true;
  });

  return (
    <div id="truelens-master-root" className="min-h-screen bg-[#09090B] font-sans text-zinc-200 flex flex-col antialiased">
      
      {/* Dynamic Background Grid Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(39,39,42,0.15),rgba(9,9,11,0))]" />
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />

      {/* Primary Global Navigation Header */}
      <header id="global-header" className="sticky top-0 z-40 bg-[#0C0C0E]/80 backdrop-blur-md border-b border-zinc-800 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#111113] border border-zinc-800 rounded-xl flex items-center justify-center shadow-lg shadow-blue-900/10">
            <div className="w-6 h-6 rounded-full border-2 border-blue-500 flex items-center justify-center relative">
              <div className="w-3 h-3 rounded-full border border-dashed border-cyan-400 animate-spin-slow" />
              <div className="absolute bottom-[-2px] right-[-2px] w-3 h-1 bg-blue-500 rotate-45 rounded-sm origin-top-left" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold font-display tracking-tight text-white">TrueLens</h1>
              <span className="px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400 font-mono text-[9px] uppercase border border-blue-500/20">v1.0-Live</span>
            </div>
            <p className="text-xs text-zinc-500">ศูนย์ตรวจสอบและพิสูจน์หลักฐานวิดีโอด้วย AI</p>
          </div>
        </div>

        {/* Global Stats */}
        <div className="flex items-center gap-6 text-xs font-mono text-zinc-500 bg-zinc-900/30 px-4 py-2 rounded-xl border border-zinc-800">
          <div className="hidden md:block">
            <span className="text-zinc-400 font-semibold">จำนวนหน้าจอ:</span> 9 หน้าจอ
          </div>
          <div className="h-4 w-[1px] bg-zinc-800 hidden md:block" />
          <div>
            <span className="text-zinc-400 font-semibold">ความแม่นยำ:</span> 98.7% (นิติวิทยาศาสตร์)
          </div>
          <div className="h-4 w-[1px] bg-zinc-800" />
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)] mr-0.5" />
            <span className="text-emerald-400 font-semibold">จำลองสถานะทำงาน</span>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main id="main-content-layout" className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">
        
        {/* LEFT COLUMN: Workspace view controls & active presentation (Covers 8 grid units on desktop) */}
        <div className="col-span-1 lg:col-span-8 space-y-6 flex flex-col justify-start">
          
          {/* Welcome Info Box */}
          <div className="bg-gradient-to-br from-[#111113] to-[#0C0C0E] border border-zinc-800 rounded-2xl p-6 relative overflow-hidden shadow-xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
            
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 text-[10px] font-mono font-bold tracking-wider uppercase border border-blue-500/20">
                การนำเสนอการออกแบบเชิงโต้ตอบ
              </span>
            </div>
            <h2 className="text-xl font-bold tracking-tight text-white font-sans">
              ยินดีต้อนรับสู่สตอรี่บอร์ด UI/UX แบบโต้ตอบของ TrueLens
            </h2>
            <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
              แอปพลิเคชันนี้ทำหน้าที่สร้างชีวิตชีวาให้กับสตอรี่บอร์ดผลิตภัณฑ์ 9 ภาพตามที่ร้องขอ คุณสามารถโต้ตอบกับเครื่องจำลองโทรศัพท์สดเพื่อทดสอบขั้นตอนการใช้งานของผู้ใช้ (หน้าจอ Splash ➔ แดชบอร์ด ➔ การเลือกวิดีโอ ➔ การสแกนทางนิติวิทยาศาสตร์ ➔ การยืนยันผลการตรวจสอบ) หรือสลับไปยังพื้นที่นำเสนอโมเดลธุรกิจ (Business Model Canvas)
            </p>

            {/* Quick Flow Navigator Panel */}
            <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="bg-zinc-950/60 border border-zinc-800 p-2.5 rounded-xl text-center">
                <span className="text-[10px] font-mono text-zinc-500 block">เฟส 1</span>
                <span className="text-xs font-semibold text-zinc-300">เริ่มต้นใช้งาน & หน้าแรก</span>
              </div>
              <div className="bg-zinc-950/60 border border-zinc-800 p-2.5 rounded-xl text-center">
                <span className="text-[10px] font-mono text-zinc-500 block">เฟส 2</span>
                <span className="text-xs font-semibold text-zinc-300">ขั้นตอนการสแกนและตรวจสอบ</span>
              </div>
              <div className="bg-zinc-950/60 border border-zinc-800 p-2.5 rounded-xl text-center">
                <span className="text-[10px] font-mono text-zinc-500 block">เฟส 3</span>
                <span className="text-xs font-semibold text-zinc-300">รายงานเชิงลึก & ดำเนินการ</span>
              </div>
              <div className="bg-zinc-950/60 border border-zinc-800 p-2.5 rounded-xl text-center">
                <span className="text-[10px] font-mono text-zinc-500 block">เฟส 4</span>
                <span className="text-xs font-semibold text-zinc-300">แผนผังกลยุทธ์ธุรกิจ</span>
              </div>
            </div>
          </div>

          {/* Workspace Tab Switcher Bar */}
          <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
            <div className="flex items-center gap-2 bg-[#111113]/60 p-1 rounded-xl border border-zinc-800">
              <button
                onClick={() => setCurrentTab('storyboard')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  currentTab === 'storyboard' 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/10' 
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" /> การนำเสนอสตอรี่บอร์ด (รูปภาพที่ 1-8)
              </button>
              
              <button
                onClick={() => {
                  setCurrentTab('canvas');
                  setSimulatorState(AppState.BUSINESS_CANVAS);
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  currentTab === 'canvas' 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/10' 
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <TrendingUp className="w-3.5 h-3.5" /> ผืนผ้าใบกลยุทธ์ธุรกิจ (รูปภาพที่ 9)
              </button>
            </div>

            {currentTab === 'storyboard' && (
              <div className="hidden sm:flex items-center gap-1.5 bg-zinc-900/30 p-1 rounded-lg border border-zinc-800/60">
                <button 
                  onClick={() => setStoryboardFilter('all')}
                  className={`px-2.5 py-1 rounded text-[10px] font-mono uppercase font-semibold ${storyboardFilter === 'all' ? 'bg-zinc-800 text-blue-400' : 'text-zinc-500 hover:text-zinc-300'}`}
                >
                  ทั้งหมด
                </button>
                <button 
                  onClick={() => setStoryboardFilter('phase1')}
                  className={`px-2.5 py-1 rounded text-[10px] font-mono uppercase font-semibold ${storyboardFilter === 'phase1' ? 'bg-zinc-800 text-blue-400' : 'text-zinc-500 hover:text-zinc-300'}`}
                >
                  เฟส 1
                </button>
                <button 
                  onClick={() => setStoryboardFilter('phase2')}
                  className={`px-2.5 py-1 rounded text-[10px] font-mono uppercase font-semibold ${storyboardFilter === 'phase2' ? 'bg-zinc-800 text-blue-400' : 'text-zinc-500 hover:text-zinc-300'}`}
                >
                  เฟส 2
                </button>
                <button 
                  onClick={() => setStoryboardFilter('phase3')}
                  className={`px-2.5 py-1 rounded text-[10px] font-mono uppercase font-semibold ${storyboardFilter === 'phase3' ? 'bg-zinc-800 text-blue-400' : 'text-zinc-500 hover:text-zinc-300'}`}
                >
                  เฟส 3
                </button>
              </div>
            )}
          </div>

          {/* Dynamic Content Switching */}
          <div className="transition-all duration-300">
            {currentTab === 'storyboard' ? (
              <StoryboardView 
                activeStepId={activeStepId}
                onStepSelect={handleStepSelect}
                currentSimulatorState={simulatorState}
              />
            ) : (
              <BusinessCanvas />
            )}
          </div>

        </div>

        {/* RIGHT COLUMN: Mobile Simulator Frame (Covers 4 grid units on desktop) */}
        <div className="col-span-1 lg:col-span-4 lg:sticky lg:top-24 h-fit">
          <div className="space-y-4">
            
            {/* Simulator Title and State Indicator */}
            <div className="flex items-center justify-between px-3">
              <span className="text-xs font-bold font-mono tracking-widest text-zinc-500 uppercase flex items-center gap-1.5">
                <Laptop className="w-3.5 h-3.5 text-zinc-400" /> อุปกรณ์จำลองสถานการณ์จริง
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400">
                สถานะ: {simulatorState}
              </span>
            </div>

            {/* Mobile Smartphone Shell and Internal App */}
            <PhoneSimulator 
              currentState={simulatorState}
              onStateChange={handleSimulatorStateChange}
              selectedVideo={selectedVideo}
              onVideoSelect={handleVideoSelectFromSimulator}
            />

            {/* Controller Help Box */}
            <div className="bg-[#111113]/60 border border-zinc-850 rounded-2xl p-4 text-center">
              <p className="text-[11px] text-zinc-500 leading-relaxed">
                โต้ตอบกับหน้าจอมือถือได้โดยตรง! คุณสามารถลากและวางไฟล์, แต้ปปุ่ม "AI" หรือ "Upload" เพื่อเลือกสื่อการตรวจสอบ หรือเลือกกดปุ่ม "Agree" เพื่อวนลูปกลับไปที่หน้าจอหลักได้ทันที
              </p>
            </div>

          </div>
        </div>

      </main>

      {/* Modern, Aesthetic System Footer */}
      <footer id="global-footer" className="bg-[#0C0C0E] border-t border-zinc-850 py-8 px-6 mt-auto text-center text-xs text-zinc-500 font-mono">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p>TrueLens © 2026. สงวนลิขสิทธิ์ทั้งหมด ปกป้องความถูกต้องสมบูรณ์ของภาพและวิดีโอบนระบบนิเวศอินเทอร์เน็ตทั่วโลก</p>
          <div className="flex items-center gap-4 text-zinc-600">
            <span className="hover:text-zinc-400 cursor-pointer">บัญชีความปลอดภัย</span>
            <span>•</span>
            <span className="hover:text-zinc-400 cursor-pointer">คู่มือการเชื่อมต่อ API</span>
            <span>•</span>
            <span className="hover:text-zinc-400 cursor-pointer">ข้อกำหนดทางกฎหมาย</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
