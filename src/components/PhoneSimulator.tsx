import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Sparkles, 
  User, 
  Menu, 
  Upload, 
  Play, 
  CheckCircle2, 
  XCircle, 
  ArrowDown, 
  RefreshCw, 
  Sliders, 
  ShieldAlert, 
  Video, 
  ChevronRight, 
  Activity, 
  Clock, 
  FileVideo,
  ArrowRight,
  ShieldCheck,
  Check,
  RotateCcw
} from 'lucide-react';
import { AppState, MockVideo } from '../types';
import { MOCK_VIDEOS } from '../data/mockVideos';

interface PhoneSimulatorProps {
  currentState: AppState;
  onStateChange: (state: AppState) => void;
  selectedVideo: MockVideo;
  onVideoSelect: (video: MockVideo) => void;
}

export default function PhoneSimulator({
  currentState,
  onStateChange,
  selectedVideo,
  onVideoSelect,
}: PhoneSimulatorProps) {
  // Splash loading progression
  const [splashProgress, setSplashProgress] = useState(70);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  // Simulate progress bar jump for Splash Screen (Picture 1)
  useEffect(() => {
    if (currentState === AppState.SPLASH) {
      setSplashProgress(70);
      const timer1 = setTimeout(() => setSplashProgress(99), 1000);
      const timer2 = setTimeout(() => {
        setSplashProgress(100);
        // Automatically transition to Dashboard when loading finishes
        setTimeout(() => {
          onStateChange(AppState.DASHBOARD);
        }, 600);
      }, 2000);

      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
      };
    } else {
      setIsPlaying(false);
    }
  }, [currentState]);

  // Simulate processing ring animation time
  useEffect(() => {
    if (currentState === AppState.PROCESSING) {
      const timer = setTimeout(() => {
        onStateChange(AppState.SUCCESS_CONFIRM);
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [currentState]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    // Select the first AI video by default on drops
    onVideoSelect(MOCK_VIDEOS[0]);
    onStateChange(AppState.MEDIA_SELECTED);
  };

  const handleSelectPreset = (video: MockVideo) => {
    onVideoSelect(video);
    onStateChange(AppState.MEDIA_SELECTED);
  };

  // Triggers processing from media selected
  const startForensicScan = () => {
    onStateChange(AppState.PROCESSING);
  };

  // Confirm decision and loop back to dashboard (Picture 8)
  const handleConfirmDecision = (type: 'agree' | 'cancel') => {
    if (type === 'agree') {
      // Show confirmation effect then loop back
      alert(`ลงทะเบียนการตัดสินใจแล้ว! บันทึกข้อเสนอแนะ: "ยอมรับผลการวิเคราะห์ว่าเป็น ${selectedVideo.type === 'AI' ? 'วิดีโอสังเคราะห์ด้วย AI' : 'วิดีโอของจริง'}". ระบบกำลังนำคุณกลับไปยังหน้าจอแดชบอร์ดหลัก`);
    }
    onStateChange(AppState.DASHBOARD);
  };

  return (
    <div id="phone-shell-wrapper" className="relative mx-auto w-full max-w-[390px] h-[780px] bg-[#09090B] rounded-[48px] p-3 border-[6px] border-[#27272A] shadow-[0_0_40px_rgba(9,9,11,0.8)] flex flex-col overflow-hidden">
      
      {/* Phone Ear Piece & Camera Notch */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-36 h-6 bg-[#09090B] rounded-b-2xl z-50 flex items-center justify-center gap-1.5">
        <div className="w-12 h-1 bg-zinc-800 rounded-full" />
        <div className="w-2.5 h-2.5 bg-zinc-900 rounded-full border border-zinc-800" />
      </div>

      {/* Internal Phone Screen Container */}
      <div id="phone-screen-viewport" className="w-full h-full rounded-[38px] bg-[#0C0C0E] overflow-y-auto scrollbar-none flex flex-col text-zinc-100 relative">
        
        <AnimatePresence mode="wait">
          
          {/* STATE 1: SPLASH SCREEN (Picture 1) */}
          {currentState === AppState.SPLASH && (
            <motion.div
              key="splash-state"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-[#09090B] flex flex-col justify-between p-8 z-30"
            >
              <div />
              {/* Brand Logo & Icon */}
              <div className="flex flex-col items-center justify-center text-center">
                <motion.div 
                  initial={{ scale: 0.8, rotate: -10 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.8, type: 'spring' }}
                  className="relative w-28 h-28 bg-[#111113] border border-zinc-800 rounded-3xl flex items-center justify-center shadow-2xl mb-6 group"
                >
                  {/* Magnifying Glass with custom nested circles */}
                  <div className="absolute inset-2 border border-blue-500/10 rounded-2xl" />
                  <div className="w-16 h-16 rounded-full border-4 border-blue-500 flex items-center justify-center relative">
                    <div className="w-8 h-8 rounded-full border border-dashed border-cyan-400 animate-spin-slow" />
                    <div className="absolute bottom-[-6px] right-[-6px] w-8 h-3 bg-blue-500 rotate-45 rounded-sm origin-top-left" />
                  </div>
                  {/* Sparkles */}
                  <Sparkles className="w-6 h-6 text-cyan-400 absolute top-3 right-3 animate-pulse" />
                  <Sparkles className="w-4 h-4 text-purple-400 absolute bottom-4 left-4 animate-bounce" />
                </motion.div>
                
                <h1 className="text-3xl font-black tracking-tight text-white font-sans">
                  True<span className="text-blue-500">Lens</span>
                </h1>
                <p className="text-xs text-zinc-500 mt-2 tracking-widest uppercase font-mono">
                  ระบบตรวจสอบความสมบูรณ์ของวิดีโอ
                </p>
              </div>

              {/* Progress bar jumping from 70% -> 99% -> 100% */}
              <div className="space-y-3 pb-8">
                <div className="flex justify-between text-xs font-mono text-zinc-500 px-1">
                  <span>การเริ่มต้นระบบ</span>
                  <span>{splashProgress}%</span>
                </div>
                <div className="w-full h-1.5 bg-[#111113] rounded-full overflow-hidden border border-zinc-800">
                  <motion.div 
                    className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"
                    animate={{ width: `${splashProgress}%` }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                  />
                </div>
                <p className="text-[9px] text-center text-zinc-600 font-mono animate-pulse">
                  กำลังตรวจสอบโมดูลหลักฐานหลักอย่างละเอียด...
                </p>
              </div>
            </motion.div>
          )}

          {/* STATE 2: MAIN HOME SCREEN / DASHBOARD (Picture 2) */}
          {currentState === AppState.DASHBOARD && (
            <motion.div
              key="dashboard-state"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col p-5 pt-8"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center hover:bg-zinc-750 transition-colors cursor-pointer">
                    <User className="w-4 h-4 text-blue-400" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-zinc-500">บัญชีผู้ใช้</div>
                    <div className="text-xs font-bold text-zinc-200">ผู้ใช้งานทั่วไป</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <button 
                    onClick={() => onStateChange(AppState.SPLASH)} 
                    title="โหลดหน้าจอเริ่มต้นใหม่"
                    className="p-1.5 bg-zinc-800/80 rounded-lg hover:bg-zinc-700 border border-zinc-700 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5 text-zinc-400" />
                  </button>
                  <button className="p-1.5 bg-zinc-800/80 rounded-lg hover:bg-zinc-700 border border-zinc-700 cursor-pointer">
                    <Menu className="w-3.5 h-3.5 text-zinc-400" />
                  </button>
                </div>
              </div>

              {/* Promo Banner / Subtitle */}
              <div className="bg-gradient-to-br from-[#111113] to-[#09090B] border border-zinc-800 rounded-2xl p-4 mb-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-full blur-xl" />
                <h2 className="text-base font-bold text-white flex items-center gap-1.5">
                  ผู้พิทักษ์สื่อจากการปลอมแปลง <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
                </h2>
                <p className="text-[11px] text-zinc-400 mt-1 leading-relaxed">
                  วิเคราะห์ความสมบูรณ์ของวิดีโอแบบเรียลไทม์ ตรวจจับการบิดเบือนใบหน้าด้วยคอมพิวเตอร์และคลื่นเสียงสังเคราะห์
                </p>
              </div>

              {/* Grid of rectangular navigation buttons */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                <button 
                  onClick={() => alert('เปิดเมนูหลักและคลังเก็บประวัติการตรวจสอบแล้ว!')}
                  className="bg-[#111113] border border-zinc-850 hover:border-zinc-700 rounded-xl p-3 flex flex-col items-center justify-center gap-2 text-center transition-all cursor-pointer group active:scale-95"
                >
                  <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400 group-hover:scale-105 transition-transform">
                    <Sliders className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-bold tracking-wider text-zinc-300">เมนู</span>
                </button>

                <button 
                  onClick={() => onStateChange(AppState.DETECTION_EMPTY)}
                  className="bg-[#111113] border border-blue-500/40 hover:border-blue-500 rounded-xl p-3 flex flex-col items-center justify-center gap-2 text-center transition-all cursor-pointer group active:scale-95"
                >
                  <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400 group-hover:scale-105 transition-transform">
                    <Search className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-bold tracking-wider text-white">AI</span>
                </button>

                <button 
                  onClick={() => onStateChange(AppState.DETECTION_EMPTY)}
                  className="bg-[#111113] border border-zinc-850 hover:border-zinc-700 rounded-xl p-3 flex flex-col items-center justify-center gap-2 text-center transition-all cursor-pointer group active:scale-95"
                >
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform">
                    <Upload className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-bold tracking-wider text-zinc-300">อัปโหลด</span>
                </button>
              </div>

              {/* Content Preview Section / Historical Logs Card */}
              <div className="flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-3 px-1">
                  <h3 className="text-xs font-bold font-mono tracking-widest text-zinc-400">การสแกนล่าสุด</h3>
                  <span className="text-[10px] text-blue-400 hover:underline cursor-pointer">ดูทั้งหมด</span>
                </div>

                <div className="space-y-3 overflow-y-auto max-h-[220px] pr-1">
                  {/* Interactive preview selection - Choose template to test */}
                  {MOCK_VIDEOS.map((video) => (
                    <div 
                      key={video.id} 
                      onClick={() => handleSelectPreset(video)}
                      className="bg-[#111113]/60 hover:bg-[#111113] border border-zinc-800 hover:border-zinc-700 rounded-xl p-3 flex items-center justify-between gap-3 cursor-pointer transition-all hover:translate-x-1 group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-zinc-900 flex-shrink-0 border border-zinc-800">
                          <img src={video.thumbnailUrl} alt="Video thumbnail" className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all" referrerPolicy="no-referrer" />
                          <div className="absolute inset-0 bg-zinc-950/20 flex items-center justify-center">
                            <Play className="w-3.5 h-3.5 text-white/95 fill-white/10" />
                          </div>
                          <span className="absolute bottom-0.5 right-0.5 text-[8px] font-mono bg-zinc-950/80 px-1 rounded text-zinc-300">{video.duration}</span>
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-[11px] font-semibold text-zinc-200 truncate leading-tight">{video.name}</h4>
                          <span className={`inline-block mt-1 px-1.5 py-0.5 text-[8px] font-mono rounded-full ${
                            video.type === 'AI' 
                              ? 'bg-red-500/10 text-red-400 border border-red-500/20' 
                              : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          }`}>
                            {video.type === 'AI' ? `ตรวจพบ AI สังเคราะห์ ${video.score}%` : 'ตรวจสอบแล้วเป็นของจริง'}
                          </span>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-zinc-600 group-hover:text-zinc-400 transition-colors" />
                    </div>
                  ))}
                </div>

                {/* Placeholder silhouette card - required by storyboard Picture 2 */}
                <div className="mt-4 bg-zinc-900/40 border border-dashed border-zinc-800 rounded-xl p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-600 flex-shrink-0">
                    <User className="w-5 h-5 text-zinc-600" />
                  </div>
                  <div className="flex-1 space-y-1.5">
                    <div className="h-2 w-1/3 bg-zinc-850 rounded animate-pulse" />
                    <div className="h-1.5 w-3/4 bg-zinc-900 rounded animate-pulse" />
                    <div className="h-1.5 w-1/2 bg-zinc-900 rounded animate-pulse" />
                  </div>
                </div>
              </div>

            </motion.div>
          )}

          {/* STATE 3: AI DETECTION MODE - EMPTY STATE (Picture 3) */}
          {currentState === AppState.DETECTION_EMPTY && (
            <motion.div
              key="detection-empty-state"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col p-5 pt-8"
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-6">
                <button 
                  onClick={() => onStateChange(AppState.DASHBOARD)}
                  className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-400 cursor-pointer"
                >
                  ←
                </button>
                <h2 className="text-sm font-bold text-zinc-100 uppercase tracking-widest font-mono">โหมดตรวจจับด้วย AI</h2>
              </div>

              {/* Drag and Drop Zone Container */}
              <div className="flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  <p className="text-xs text-zinc-400 text-center px-2 leading-relaxed font-sans">
                    อัปโหลดไฟล์วิดีโอเพื่อเรียกใช้ระบบประเมินความสมบูรณ์เชิงพื้นที่และคลื่นเสียงสังเคราะห์
                  </p>

                  <div 
                    id="dropzone-detector"
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => handleSelectPreset(MOCK_VIDEOS[0])} // auto-selects AI video on click
                    className={`h-72 border-2 border-dashed rounded-3xl flex flex-col items-center justify-center p-6 text-center transition-all cursor-pointer ${
                      isDragging 
                        ? 'border-blue-500 bg-blue-500/5 scale-[1.02]' 
                        : 'border-zinc-800 hover:border-zinc-700 bg-zinc-900/40 hover:bg-zinc-900/60'
                    }`}
                  >
                    <div className="w-16 h-16 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400 mb-4 border border-zinc-800 shadow-inner">
                      <ArrowDown className="w-8 h-8 text-blue-500 animate-bounce" />
                    </div>
                    
                    <span className="text-sm font-bold text-white mb-1.5">ลากและวางไฟล์ของคุณที่นี่</span>
                    <p className="text-[10px] text-zinc-500 max-w-[200px] leading-relaxed mb-4 font-sans">
                      หรือคลิกเพื่อเลือกวิดีโอตัวอย่างที่เตรียมไว้ด้านล่าง
                    </p>

                    <div className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold tracking-wide transition-all shadow-md">
                      อัปโหลด
                    </div>
                  </div>
                </div>

                {/* Presets Quick Picker at the bottom for sandbox simplicity */}
                <div className="bg-[#111113]/60 border border-zinc-800 rounded-2xl p-4">
                  <h4 className="text-[10px] font-bold font-mono tracking-wider text-zinc-500 mb-3 uppercase">
                    เลือกวิดีโอตัวอย่างเพื่อทดสอบ:
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    {MOCK_VIDEOS.map((v) => (
                      <button 
                        key={v.id} 
                        onClick={() => handleSelectPreset(v)}
                        className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                          v.type === 'AI' 
                            ? 'bg-red-500/5 hover:bg-red-500/10 border-red-500/20 hover:border-red-500/30 text-red-400' 
                            : 'bg-emerald-500/5 hover:bg-emerald-500/10 border-emerald-500/20 hover:border-emerald-500/30 text-emerald-400'
                        }`}
                      >
                        <div className="text-[10px] font-semibold truncate">{v.name}</div>
                        <span className="text-[8px] font-mono opacity-80 uppercase">{v.type === 'AI' ? 'ตัวอย่าง AI' : 'ตัวอย่างของจริง'}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

            </motion.div>
          )}

          {/* STATE 4: MEDIA SELECTED / VIDEO PREVIEW (Picture 4) */}
          {currentState === AppState.MEDIA_SELECTED && (
            <motion.div
              key="media-selected-state"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col p-5 pt-8 justify-between"
            >
              <div>
                {/* Header */}
                <div className="flex items-center gap-3 mb-5">
                  <button 
                    onClick={() => onStateChange(AppState.DETECTION_EMPTY)}
                    className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-400 cursor-pointer"
                  >
                    ←
                  </button>
                  <h2 className="text-xs font-bold text-zinc-100 uppercase tracking-widest font-mono">เลือกสื่อสำเร็จแล้ว</h2>
                </div>

                {/* Video Player Preview Widget */}
                <div className="bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden relative shadow-2xl mb-4 group aspect-video flex items-center justify-center">
                  <img src={selectedVideo.thumbnailUrl} alt="Thumbnail preview" className="absolute inset-0 w-full h-full object-cover opacity-40 blur-[1px]" referrerPolicy="no-referrer" />
                  
                  {/* Subtle Scanlines Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent pointer-events-none" />

                  {/* Play Button Overlay */}
                  <button 
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="relative w-14 h-14 rounded-full bg-blue-600 hover:bg-blue-500 text-white flex items-center justify-center shadow-lg transform transition-transform hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    {isPlaying ? (
                      <span className="text-xs font-bold tracking-widest font-mono uppercase">หยุดชั่วคราว</span>
                    ) : (
                      <Play className="w-6 h-6 fill-white ml-0.5" />
                    )}
                  </button>

                  {/* Video duration timestamp bottom right */}
                  <span className="absolute bottom-3 right-3 text-xs font-mono bg-zinc-950/80 border border-zinc-800 px-2 py-0.5 rounded text-zinc-200">
                    {selectedVideo.duration}
                  </span>

                  {/* Real-time pulse indicator */}
                  {isPlaying && (
                    <span className="absolute top-3 left-3 px-2 py-0.5 bg-blue-500/10 border border-blue-500/30 text-[9px] font-mono rounded-full text-blue-400 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-ping" />
                      กำลังจำลองการเล่นสื่อ
                    </span>
                  )}
                </div>

                {/* Status Media file details */}
                <div className="bg-[#111113] border border-zinc-800 rounded-xl p-3.5 space-y-2">
                  <div className="flex items-start gap-2.5">
                    <FileVideo className="w-4 h-4 text-blue-400 mt-0.5" />
                    <div className="min-w-0 flex-1">
                      <div className="text-[10px] font-mono text-zinc-500">SELECTED_FILE</div>
                      <h4 className="text-xs font-bold text-white truncate">{selectedVideo.name}</h4>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-zinc-800/60">
                    <div>
                      <span className="text-[9px] font-mono text-zinc-500 block">ขนาดไฟล์</span>
                      <span className="text-xs font-bold text-zinc-300">{selectedVideo.fileSize}</span>
                    </div>
                    <div>
                      <span className="text-[9px] font-mono text-zinc-500 block">การเข้ารหัส</span>
                      <span className="text-xs font-bold text-zinc-300">AVC/H.264</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action trigger button */}
              <div className="space-y-3 pb-2">
                <button 
                  onClick={startForensicScan}
                  className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm tracking-wide transition-all shadow-lg shadow-blue-500/10 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Activity className="w-4 h-4 animate-pulse" /> เริ่มการสแกนความสมบูรณ์
                </button>
                <button 
                  onClick={() => onStateChange(AppState.DETECTION_EMPTY)}
                  className="w-full py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-850 text-zinc-400 font-semibold text-xs tracking-wide transition-all cursor-pointer"
                >
                  เลือกไฟล์อื่น
                </button>
              </div>

            </motion.div>
          )}

          {/* STATE 5: PROCESSING / LOADING STATE (Picture 5) */}
          {currentState === AppState.PROCESSING && (
            <motion.div
              key="processing-state"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col p-8 justify-between items-center z-20"
            >
              <div />

              {/* Central spinning progress ring */}
              <div className="flex flex-col items-center">
                <div className="relative w-40 h-40 flex items-center justify-center mb-8">
                  {/* Outer spinning ring with dashed/dotted border */}
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
                    className="absolute inset-0 rounded-full border-4 border-dashed border-cyan-500/60"
                  />
                  
                  {/* Secondary counter-rotating ring */}
                  <motion.div 
                    animate={{ rotate: -360 }}
                    transition={{ repeat: Infinity, duration: 6, ease: 'linear' }}
                    className="absolute inset-2 rounded-full border-2 border-dotted border-blue-500/40"
                  />

                  {/* Inner logo or placeholder */}
                  <div className="w-24 h-24 rounded-full bg-zinc-950 flex flex-col items-center justify-center border border-zinc-850 shadow-xl">
                    <Activity className="w-8 h-8 text-blue-500 animate-pulse mb-1" />
                    <span className="text-[10px] font-mono text-cyan-400">กำลังวิเคราะห์</span>
                  </div>
                </div>

                <div className="text-center space-y-2">
                  <h3 className="text-sm font-bold text-zinc-100 tracking-wide font-sans">กำลังประเมินเฟรมวิดีโอ</h3>
                  <p className="text-[10px] text-zinc-500 max-w-[220px] mx-auto leading-relaxed font-sans">
                    กำลังวิเคราะห์ขอบเขตเชิงพื้นที่, ความสอดคล้องระหว่างเฟรม และลักษณะเด่นของเสียงสังเคราะห์...
                  </p>
                </div>
              </div>

              {/* Lowercase status indicator required by Picture 5 */}
              <div className="pb-6">
                <span className="text-xs font-mono text-zinc-600 tracking-widest animate-pulse lowercase">
                  loading
                </span>
              </div>
            </motion.div>
          )}

          {/* STATE 6: PROCESS COMPLETE SUCCESS SCREEN (Picture 6) */}
          {currentState === AppState.SUCCESS_CONFIRM && (
            <motion.div
              key="success-confirm-state"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col p-5 pt-8 justify-between"
            >
              <div>
                {/* Top Success Header with green checkmark */}
                <div className="flex items-center justify-between bg-emerald-500/10 border border-emerald-500/20 px-4 py-3 rounded-xl mb-6">
                  <span className="text-xs font-bold text-emerald-400 tracking-wider uppercase flex items-center gap-2">
                    <Check className="w-4 h-4 bg-emerald-500/20 rounded-full p-0.5 text-emerald-400" /> สำเร็จ
                  </span>
                  <span className="text-[10px] font-mono text-emerald-500/80 uppercase">รายงานพร้อมแล้ว</span>
                </div>

                {/* Center card containing verification checkmark inside rectangular box */}
                <div className="bg-[#111113] border border-zinc-800 rounded-2xl p-6 text-center space-y-6 shadow-xl mb-4">
                  
                  {/* Verification symbol inside rectangular box */}
                  <div className="mx-auto w-24 h-24 border border-zinc-850 bg-zinc-950 rounded-xl flex items-center justify-center shadow-inner relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/5 to-transparent pointer-events-none" />
                    {selectedVideo.type === 'AI' ? (
                      <ShieldAlert className="w-12 h-12 text-red-500 animate-pulse" />
                    ) : (
                      <ShieldCheck className="w-12 h-12 text-emerald-400 animate-pulse" />
                    )}
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-sm font-bold text-white tracking-wide">
                      {selectedVideo.type === 'AI' ? 'ตรวจพบความผิดปกติที่น่าสงสัย' : 'ไม่พบความผิดปกติที่เป็นอันตราย'}
                    </h3>
                    
                    {/* Primary result description */}
                    <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                      {selectedVideo.type === 'AI' 
                        ? `วิดีโอนี้ถูกสร้างขึ้นด้วยปัญญาประดิษฐ์ (AI) มีความเป็นไปได้สูงมาก`
                        : `วิดีโอนี้แสดงคุณลักษณะทางชีวภาพและการถ่ายภาพตามปกติ (วิดีโอจริง)`
                      }
                    </p>
                  </div>
                </div>

                {/* Metadata summary */}
                <div className="bg-zinc-950/40 rounded-xl p-3 border border-zinc-800 flex items-center justify-between">
                  <span className="text-[10px] font-mono text-zinc-500">FORENSIC_ACCURACY</span>
                  <span className="text-[10px] font-mono text-blue-400 font-bold">ตรวจสอบแล้วแม่นยำ 98.7%</span>
                </div>
              </div>

              {/* Navigation button trigger for Deep Dive */}
              <div className="pb-2">
                <button 
                  onClick={() => onStateChange(AppState.DEEP_DIVE)}
                  className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm tracking-wide transition-all shadow-lg flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  ดูรายงานวิเคราะห์อย่างละเอียด <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </motion.div>
          )}

          {/* STATE 7: DEEP-DIVE ANALYSIS VIEW - SCROLL STATE (Picture 7) */}
          {currentState === AppState.DEEP_DIVE && (
            <motion.div
              key="deep-dive-state"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col p-5 pt-8 justify-between"
            >
              <div className="flex-1 overflow-y-auto pr-1 scrollbar-thin">
                {/* Header */}
                <div className="flex items-center gap-3 mb-5">
                  <button 
                    onClick={() => onStateChange(AppState.SUCCESS_CONFIRM)}
                    className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-750 text-zinc-400 cursor-pointer"
                  >
                    ←
                  </button>
                  <h2 className="text-xs font-bold text-zinc-100 uppercase tracking-widest font-mono">การวิเคราะห์อย่างละเอียด</h2>
                </div>

                {/* Score Heading Highlight */}
                <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5 mb-5 text-center relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-red-500/5 rounded-full blur-xl" />
                  
                  <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">คะแนนความเป็นไปได้</span>
                  <h2 className={`text-2xl font-black tracking-tight mt-1 ${
                    selectedVideo.type === 'AI' ? 'text-red-500' : 'text-emerald-400'
                  }`}>
                    {selectedVideo.type === 'AI' ? 'สังเคราะห์ด้วย AI' : 'สื่อของจริง'} {selectedVideo.type === 'AI' ? `${selectedVideo.score}%` : `${100 - selectedVideo.score}%`}
                  </h2>
                  <p className="text-[10px] text-zinc-400 mt-2 leading-relaxed font-sans">
                    {selectedVideo.description}
                  </p>
                </div>

                {/* Anomaly list representing descriptive data blocks */}
                <div className="space-y-4 mb-6">
                  <div className="flex items-center justify-between px-1">
                    <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">โมดูลการสแกน</span>
                    <span className="text-[10px] font-mono text-blue-400">ทุกโหนดทำงานปกติ</span>
                  </div>

                  {selectedVideo.anomalies.map((anomaly, idx) => (
                    <div key={idx} className="bg-[#111113] border border-zinc-850 rounded-xl p-3.5 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-zinc-200">{anomaly.category}</span>
                        <span className={`text-[9px] font-mono px-2 py-0.5 rounded-full ${
                          anomaly.severity === 'high' 
                            ? 'bg-red-500/15 text-red-400 border border-red-500/20' 
                            : anomaly.severity === 'medium'
                            ? 'bg-amber-500/15 text-amber-400 border border-amber-500/20'
                            : 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20'
                        }`}>
                          เบี่ยงเบน {anomaly.confidence}%
                        </span>
                      </div>
                      
                      {/* Interactive visual bar indicating deviation level */}
                      <div className="w-full h-1.5 bg-zinc-950 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${
                            anomaly.severity === 'high' ? 'bg-red-500' : anomaly.severity === 'medium' ? 'bg-amber-500' : 'bg-emerald-500'
                          }`}
                          style={{ width: `${anomaly.confidence}%` }}
                        />
                      </div>

                      <p className="text-[10px] text-zinc-400 leading-relaxed font-sans pt-1">
                        {anomaly.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action buttons horizontally aligned (Agree - blue, Cancel - red) */}
              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-zinc-800/60">
                <button 
                  onClick={() => handleConfirmDecision('agree')}
                  className="py-3.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs tracking-wider uppercase transition-all shadow-md active:scale-95 cursor-pointer text-center"
                >
                  ยอมรับ
                </button>
                <button 
                  onClick={() => handleConfirmDecision('cancel')}
                  className="py-3.5 px-4 rounded-xl bg-red-600/15 hover:bg-red-600/25 border border-red-500/20 hover:border-red-500/30 text-red-400 font-bold text-xs tracking-wider uppercase transition-all active:scale-95 cursor-pointer text-center"
                >
                  ยกเลิก
                </button>
              </div>

            </motion.div>
          )}

        </AnimatePresence>
      </div>

      {/* Bottom Home Indicator Bar (iOS style) */}
      <div className="w-28 h-1 bg-zinc-800 rounded-full mx-auto mt-2 mb-1 pointer-events-none" />
    </div>
  );
}
