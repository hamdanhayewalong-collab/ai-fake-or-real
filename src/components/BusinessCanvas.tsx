import React from 'react';
import { 
  Handshake, 
  Play, 
  Lightbulb, 
  HeartHandshake, 
  Users, 
  Cpu, 
  Tv, 
  Coins, 
  DollarSign,
  ArrowRight,
  Sparkles,
  Layers,
  ArrowUpRight
} from 'lucide-react';

interface CanvasCardProps {
  title: string;
  icon: React.ReactNode;
  items: string[];
  color: string;
  badge?: string;
}

const CanvasCard: React.FC<CanvasCardProps> = ({ title, icon, items, color, badge }) => (
  <div id={`bmc-card-${title.toLowerCase().replace(/\s+/g, '-')}`} className="bg-[#111113]/90 border border-zinc-800 rounded-xl p-5 hover:border-zinc-700 transition-all duration-300 shadow-lg group relative overflow-hidden flex flex-col justify-between">
    <div className={`absolute top-0 left-0 w-1.5 h-full ${color}`} />
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-zinc-800/80 group-hover:bg-zinc-800 text-zinc-300 transition-colors">
            {icon}
          </div>
          <h4 className="font-semibold text-sm tracking-wide text-zinc-100">{title}</h4>
        </div>
        {badge && (
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
            {badge}
          </span>
        )}
      </div>
      <ul className="space-y-2.5">
        {items.map((item, idx) => (
          <li key={idx} className="flex items-start gap-2 text-xs text-zinc-400 leading-relaxed group-hover:text-zinc-300 transition-colors">
            <span className="text-zinc-600 font-bold mt-0.5">•</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
    <div className="mt-4 pt-3 border-t border-zinc-800/60 flex justify-end opacity-0 group-hover:opacity-100 transition-opacity">
      <span className="text-[10px] font-mono text-zinc-500 flex items-center gap-1">
        ขอบเขตนิติวิทยาศาสตร์ <ArrowUpRight className="w-3 h-3" />
      </span>
    </div>
  </div>
);

export default function BusinessCanvas() {
  const canvasData = [
    {
      title: 'พันธมิตรหลัก',
      icon: <Handshake className="w-4 h-4 text-emerald-400" />,
      color: 'bg-emerald-500',
      badge: 'พันธมิตร',
      items: [
        'ทีมความปลอดภัยของโซเชียลมีเดีย (TikTok, Meta, X)',
        'เครือข่ายตรวจสอบข้อเท็จจริงระหว่างประเทศ (IFCN)',
        'สำนักข่าวและสมาคมสื่อสารมวลชน (Reuters, AP)',
        'ผู้ให้บริการเบราว์เซอร์ (Chrome Web Store, Safari Addons)'
      ]
    },
    {
      title: 'กิจกรรมหลัก',
      icon: <Cpu className="w-4 h-4 text-blue-400" />,
      color: 'bg-blue-500',
      badge: 'นิติวิทยาศาสตร์',
      items: [
        'การฝึกอบรมโมเดลและอัลกอริทึมวิดีโอ Forensic AI อย่างต่อเนื่อง',
        'การเพิ่มประสิทธิภาพการตรวจสอบความสอดคล้องเชิงพื้นที่และเวลาของวิดีโอ',
        'เลเยอร์การเชื่อมต่อ API โดยตรงสำหรับลูกค้าองค์กร',
        'การต่อต้านการโคลนเสียงและลายเซ็นความไม่เข้ากันของ Vocoder'
      ]
    },
    {
      title: 'คุณค่าที่เสนอ',
      icon: <Lightbulb className="w-4 h-4 text-amber-400" />,
      color: 'bg-amber-500',
      badge: 'หลักสำคัญ TrueLens',
      items: [
        'ความแม่นยำ 98.7% ในระบบวิดีโอสร้างสรรค์ (Generative Video) ปัจจุบัน',
        'การสแกนแบบสองเส้นทาง (ไบโอเมตริกใบหน้า + เสียงสังเคราะห์)',
        'การสแกนที่ตอบสนองรวดเร็ว (ต่ำกว่า 30 วินาทีต่อคลิปความยาว 1 นาที)',
        'การติดตามลายน้ำที่ปลอดภัยและการตรวจสอบแหล่งที่มาด้วยการเข้ารหัส'
      ]
    },
    {
      title: 'ความสัมพันธ์กับลูกค้า',
      icon: <HeartHandshake className="w-4 h-4 text-pink-400" />,
      color: 'bg-pink-500',
      badge: 'สนับสนุน SLA',
      items: [
        'แดชบอร์ดบริการตนเองสำหรับผู้ชมทั่วไป',
        'SLA ที่กำหนดเองสำหรับองค์กรและตัวแทนสนับสนุนโดยเฉพาะ',
        'REST API และเว็บฮุคอัตโนมัติสำหรับไปป์ไลน์การทำงานปริมาณสูง',
        'การแบ่งปันทะเบียนความผิดปกติสำหรับฐานข้อมูลความน่าเชื่อถือทั่วโลก'
      ]
    },
    {
      title: 'กลุ่มลูกค้า',
      icon: <Users className="w-4 h-4 text-indigo-400" />,
      color: 'bg-indigo-500',
      badge: 'ตลาดเป้าหมาย',
      items: [
        'ห้องข่าวและสำนักข่าว (ความปลอดภัยด้านชื่อเสียง)',
        'ทีมความปลอดภัยทางไซเบอร์ขององค์กร (การป้องกันดีปเฟกของ CEO)',
        'คณะกรรมการการเลือกตั้งและกลุ่มตรวจสอบการบริหารงานสาธารณะ',
        'ประชาชนทั่วไปที่ต้องการตรวจสอบความถูกต้องของข้อความไวรัล'
      ]
    },
    {
      title: 'ทรัพยากรหลัก',
      icon: <Layers className="w-4 h-4 text-cyan-400" />,
      color: 'bg-cyan-500',
      badge: 'ทรัพย์สินทางปัญญา',
      items: [
        'คลังภาพดีปเฟกที่มีกรรมสิทธิ์ (มากกว่า 1.2 ล้านตัวอย่าง)',
        'เลเยอร์การยืนยันระบบประสาทแบบติดตั้งที่ขอบ (Edge)',
        'ลายเซ็นการประสานการสะท้อนเสียงที่จดสิทธิบัตร',
        'ผู้เชี่ยวชาญด้านนิติวิทยาศาสตร์และที่ปรึกษาปริญญาเอกด้านคอมพิวเตอร์วิทัศน์'
      ]
    },
    {
      title: 'ช่องทาง',
      icon: <Tv className="w-4 h-4 text-purple-400" />,
      color: 'bg-purple-500',
      badge: 'จุดสัมผัส',
      items: [
        'เว็บแอป TrueLens / พอร์ทัลมือถือที่ตอบสนองได้ดี',
        'API นักพัฒนาโดยตรงและคลังระบบ SDK',
        'ส่วนขยายเบราว์เซอร์สำหรับแสดงทับฟีดโซเชียลมีเดีย',
        'บอทตรวจสอบการปฏิบัติตามข้อกำหนดใน Slack และ Teams'
      ]
    }
  ];

  return (
    <div id="business-canvas-container" className="bg-[#09090B] border border-zinc-800 rounded-2xl p-6 md:p-8 text-zinc-100 shadow-2xl relative overflow-hidden">
      {/* Background radial gradient decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 border-b border-zinc-800 pb-6 relative z-10">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-400 text-[11px] font-mono font-semibold tracking-wide uppercase border border-blue-500/20 flex items-center gap-1.5">
              <Sparkles className="w-3 h-3" /> เฟส 4: การวางแผนผลิตภัณฑ์
            </span>
          </div>
          <h2 className="text-2xl font-bold font-sans tracking-tight text-white flex items-center gap-2">
            ผืนผ้าใบโมเดลธุรกิจ TrueLens <span className="text-zinc-500 font-normal text-lg">| การนำเสนอเชิงกลยุทธ์</span>
          </h2>
          <p className="text-sm text-zinc-400 mt-1 max-w-3xl leading-relaxed">
            รูปภาพที่ 9 ของสตอรี่บอร์ด โครงร่างแดชบอร์ดโดยละเอียดที่เน้นตำแหน่งในตลาด, โครงสร้างพื้นฐานต้นทุน, แหล่งที่มาของรายได้ และโครงสร้างระบบของบริการตรวจจับดีปเฟก
          </p>
        </div>
        
        <div className="flex items-center gap-3 self-start md:self-center bg-[#111113]/60 p-2 rounded-lg border border-zinc-800/80">
          <div className="flex -space-x-2">
            <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-[10px] font-bold text-white border border-zinc-950">T</div>
            <div className="w-6 h-6 rounded-full bg-emerald-600 flex items-center justify-center text-[10px] font-bold text-white border border-zinc-950">L</div>
            <div className="w-6 h-6 rounded-full bg-purple-600 flex items-center justify-center text-[10px] font-bold text-white border border-zinc-950">AI</div>
          </div>
          <span className="text-xs font-mono text-zinc-400">ผืนผ้าใบที่ผ่านการตรวจสอบแล้ว</span>
        </div>
      </div>

      {/* Central Grid Framework */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6 relative z-10">
        {/* Col 1: Key Partners */}
        <div className="lg:col-span-1 space-y-4">
          <CanvasCard 
            title={canvasData[0].title}
            icon={canvasData[0].icon}
            items={canvasData[0].items}
            color={canvasData[0].color}
            badge={canvasData[0].badge}
          />
        </div>

        {/* Col 2: Key Activities & Key Resources */}
        <div className="lg:col-span-1 space-y-4 flex flex-col justify-between">
          <CanvasCard 
            title={canvasData[1].title}
            icon={canvasData[1].icon}
            items={canvasData[1].items}
            color={canvasData[1].color}
            badge={canvasData[1].badge}
          />
          <CanvasCard 
            title={canvasData[5].title}
            icon={canvasData[5].icon}
            items={canvasData[5].items}
            color={canvasData[5].color}
            badge={canvasData[5].badge}
          />
        </div>

        {/* Col 3: Value Propositions */}
        <div className="lg:col-span-1 space-y-4 flex">
          <div className="w-full flex">
            <CanvasCard 
              title={canvasData[2].title}
              icon={canvasData[2].icon}
              items={canvasData[2].items}
              color={canvasData[2].color}
              badge={canvasData[2].badge}
            />
          </div>
        </div>

        {/* Col 4: Customer Relationships & Channels */}
        <div className="lg:col-span-1 space-y-4 flex flex-col justify-between">
          <CanvasCard 
            title={canvasData[3].title}
            icon={canvasData[3].icon}
            items={canvasData[3].items}
            color={canvasData[3].color}
            badge={canvasData[3].badge}
          />
          <CanvasCard 
            title={canvasData[6].title}
            icon={canvasData[6].icon}
            items={canvasData[6].items}
            color={canvasData[6].color}
            badge={canvasData[6].badge}
          />
        </div>

        {/* Col 5: Customer Segments */}
        <div className="lg:col-span-1 space-y-4">
          <CanvasCard 
            title={canvasData[4].title}
            icon={canvasData[4].icon}
            items={canvasData[4].items}
            color={canvasData[4].color}
            badge={canvasData[4].badge}
          />
        </div>
      </div>

      {/* Bottom Row: Cost Structure & Revenue Streams */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10">
        {/* Cost Structure */}
        <div id="bmc-cost-structure" className="bg-[#111113]/90 border border-zinc-800 rounded-xl p-5 hover:border-zinc-700 transition-all duration-300 shadow-lg relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-red-500" />
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-zinc-800/80 text-zinc-300">
                  <Coins className="w-4 h-4 text-red-400" />
                </div>
                <h4 className="font-semibold text-sm tracking-wide text-zinc-100">โครงสร้างต้นทุน (Cost Structure)</h4>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-red-500/10 text-red-400 border border-red-500/20">
                ค่าใช้จ่ายในการดำเนินงาน
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block">เซิร์ฟเวอร์และการคำนวณ</span>
                <p className="text-xs text-zinc-300 leading-relaxed font-sans">ค่าใช้จ่ายระบบคลาวด์คลัสเตอร์ GPU สำหรับการสแกนไบโอเมตริกหลายสเปกตรัมในทันทีและการวิเคราะห์การเรียนรู้เชิงลึกแบบเฟรมต่อเฟรมอย่างต่อเนื่อง</p>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block">วิจัยและพัฒนาทางนิติวิทยาศาสตร์</span>
                <p className="text-xs text-zinc-300 leading-relaxed font-sans">การสรรหาผู้เชี่ยวชาญระดับปริญญาเอกด้านการวิจัยเฉพาะทางในด้านความผิดปกติเชิงพื้นที่, รูปแบบการเรนเดอร์ดีปเฟก และการปรับแต่งโมเดลเชิงรุก</p>
              </div>
            </div>
          </div>
        </div>

        {/* Revenue Streams */}
        <div id="bmc-revenue-streams" className="bg-[#111113]/90 border border-zinc-800 rounded-xl p-5 hover:border-zinc-700 transition-all duration-300 shadow-lg relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-blue-500" />
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-zinc-800/80 text-zinc-300">
                  <DollarSign className="w-4 h-4 text-blue-400" />
                </div>
                <h4 className="font-semibold text-sm tracking-wide text-zinc-100">แหล่งที่มาของรายได้ (Revenue Streams)</h4>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                โมเดลรายรับ
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block">ราคา API สำหรับองค์กร</span>
                <p className="text-xs text-zinc-300 leading-relaxed font-sans">การเรียกเก็บเงินตามปริมาณการใช้งานจริง ($0.05 ต่อนาทีที่ประมวลผล) มุ่งเป้าไปที่ห้องข่าวขนาดใหญ่ ผู้ตรวจสอบข้อเท็จจริง และคณะกรรมการความปลอดภัย</p>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block">ระดับ Pro สำหรับบุคคลทั่วไป</span>
                <p className="text-xs text-zinc-300 leading-relaxed font-sans">โมเดล SaaS เริ่มต้นที่ $15/เดือน สิทธิ์อัปโหลดวิดีโอทางนิติวิทยาศาสตร์แบบลากและวางที่มีความสำคัญสูงไม่จำกัด และแดชบอร์ดการวิเคราะห์ที่ลึกยิ่งขึ้น</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
