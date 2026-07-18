import React from 'react';
import { 
  Sparkles, 
  Tv, 
  Sliders, 
  Search, 
  Upload, 
  Play, 
  CheckCircle2, 
  TrendingUp, 
  UserCheck, 
  Activity,
  HeartHandshake,
  ArrowRight,
  MonitorPlay
} from 'lucide-react';
import { StoryboardStep, AppState } from '../types';
import { STORYBOARD_STEPS } from '../data/storyboardSteps';

interface StoryboardViewProps {
  activeStepId: number;
  onStepSelect: (step: StoryboardStep) => void;
  currentSimulatorState: AppState;
}

const getStepIcon = (id: number) => {
  switch (id) {
    case 1: return <Sparkles className="w-5 h-5 text-amber-400" />;
    case 2: return <Tv className="w-5 h-5 text-blue-400" />;
    case 3: return <Upload className="w-5 h-5 text-indigo-400" />;
    case 4: return <Play className="w-5 h-5 text-cyan-400" />;
    case 5: return <Activity className="w-5 h-5 text-pink-400" />;
    case 6: return <CheckCircle2 className="w-5 h-5 text-emerald-400" />;
    case 7: return <Sliders className="w-5 h-5 text-purple-400" />;
    case 8: return <UserCheck className="w-5 h-5 text-teal-400" />;
    case 9: return <TrendingUp className="w-5 h-5 text-orange-400" />;
    default: return <Sparkles className="w-5 h-5 text-slate-400" />;
  }
};

export default function StoryboardView({
  activeStepId,
  onStepSelect,
  currentSimulatorState,
}: StoryboardViewProps) {
  return (
    <div className="space-y-6">
      {/* Dynamic Header */}
      <div className="border-b border-zinc-800 pb-4">
        <h3 className="text-lg font-bold font-sans text-white flex items-center gap-2">
          ตารางนำเสนอสตอรี่บอร์ด <span className="text-xs font-mono font-normal text-zinc-500 bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded">9 รูปภาพ / 4 เฟส</span>
        </h3>
        <p className="text-xs text-zinc-400 mt-1">
          คลิกที่การ์ดใดก็ได้เพื่อโหลดสถานะภาพที่สอดคล้องกันในระบบจำลองโทรศัพท์แบบโต้ตอบทางขวา
        </p>
      </div>

      {/* Grid containing the cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {STORYBOARD_STEPS.map((step) => {
          // Determine if this step is currently selected or matches the active state
          const isSimulatorStateMatch = currentSimulatorState === step.targetState && step.id !== 8;
          const isSelected = activeStepId === step.id || isSimulatorStateMatch;

          return (
            <div 
              key={step.id}
              onClick={() => onStepSelect(step)}
              className={`bg-[#111113]/40 border rounded-2xl p-5 hover:bg-[#111113]/80 transition-all duration-300 cursor-pointer flex flex-col justify-between group relative overflow-hidden ${
                isSelected 
                  ? 'border-blue-500/80 shadow-[0_0_15px_rgba(59,130,246,0.15)] ring-1 ring-blue-500/20' 
                  : 'border-zinc-800/80 hover:border-zinc-700'
              }`}
            >
              {/* Radial overlay for active step */}
              {isSelected && (
                <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full blur-xl pointer-events-none" />
              )}

              <div>
                {/* Card Top Information */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className={`p-2 rounded-xl border transition-colors ${
                      isSelected 
                        ? 'bg-blue-500/10 border-blue-500/20 text-blue-400' 
                        : 'bg-zinc-900 border border-zinc-800 text-zinc-400 group-hover:text-zinc-300'
                    }`}>
                      {getStepIcon(step.id)}
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-zinc-500 uppercase block tracking-wider font-semibold">
                        {step.phase}
                      </span>
                      <h4 className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors flex items-center gap-1.5">
                        {step.pictureNumber}: {step.title}
                      </h4>
                    </div>
                  </div>

                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                    isSelected 
                      ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30' 
                      : 'bg-zinc-950 text-zinc-500'
                  }`}>
                    {step.targetState}
                  </span>
                </div>

                {/* User Requested Prompt (Literal translation) */}
                <div className="bg-zinc-950/60 border border-zinc-800 rounded-xl p-3 mb-3.5">
                  <div className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest mb-1 font-bold">ข้อความสั่งการสตอรี่บอร์ดดั้งเดิม</div>
                  <p className="text-xs text-zinc-300 leading-relaxed italic">
                    "{step.prompt}"
                  </p>
                </div>

                {/* Design implementation annotation */}
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Card Footer Action */}
              <div className="mt-5 pt-3.5 border-t border-zinc-800/60 flex items-center justify-between text-[11px]">
                <span className="font-mono text-zinc-500">
                  SYSTEM_ID: TL-0{step.id}
                </span>

                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    onStepSelect(step);
                  }}
                  className={`flex items-center gap-1.5 font-semibold font-mono rounded-lg px-2.5 py-1 text-[10px] uppercase transition-all cursor-pointer ${
                    isSelected 
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-600/10' 
                      : 'bg-zinc-900 hover:bg-zinc-800 text-zinc-400 group-hover:text-zinc-200'
                  }`}
                >
                  <MonitorPlay className="w-3.5 h-3.5" /> 
                  {isSelected ? 'เปิดใช้งานอยู่' : 'รันสถานะนี้'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
