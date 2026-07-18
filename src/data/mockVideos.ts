import { MockVideo } from '../types';

export const MOCK_VIDEOS: MockVideo[] = [
  {
    id: 'ai-1',
    name: 'AI_1_deepfake_interview.mp4',
    duration: '0:39',
    durationSeconds: 39,
    fileSize: '12.4 MB',
    type: 'AI',
    score: 90,
    description: 'วิดีโอนี้มีองค์ประกอบสังเคราะห์ ตรวจพบการบิดเบือนใบหน้าบริเวณปาก ร่วมกับความถี่ในการกะพริบตาที่ไม่เป็นธรรมชาติ และรอยเท้าของเสียงที่เกิดจากการสังเคราะห์เสียงระบบประสาท (Neural TTS)',
    thumbnailUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
    anomalies: [
      {
        category: 'ความผันผวนของขอบเขตใบหน้า',
        confidence: 94,
        description: 'ตรวจพบการบิดเบือนขนาดเล็กตามแนวขากรรไกรและมุมปากในระหว่างการพูดด้วยความเร็วสูง',
        severity: 'high'
      },
      {
        category: 'อัตราการกะพริบตาทางชีวภาพ',
        confidence: 87,
        description: 'อัตราการกะพริบตาต่ำกว่ามาตรฐานทางชีวภาพทั่วไปถึง 84% พร้อมกับการเคลื่อนไหวพร้อมกันอย่างไม่เป็นธรรมชาติ',
        severity: 'high'
      },
      {
        category: 'รอยเท้าการสังเคราะห์เสียง',
        confidence: 91,
        description: 'การวิเคราะห์สเปกตรัมตรวจพบสิ่งประดิษฐ์ของโวโคเดอร์ประสาทความถี่สูงซึ่งเป็นเอกลักษณ์ของโมเดลโคลนเสียงสมัยใหม่',
        severity: 'high'
      },
      {
        category: 'ความไม่สอดคล้องของเฟรมตามเวลา',
        confidence: 76,
        description: 'ความคลาดเคลื่อนระหว่างเฟรมที่ 60fps แสดงให้เห็นภาพซ้อนเล็กน้อยรอบๆ ติ่งหูและโครงเส้นผม',
        severity: 'medium'
      }
    ]
  },
  {
    id: 'ai-2',
    name: 'AI_2_synthetic_anchor.mp4',
    duration: '1:15',
    durationSeconds: 75,
    fileSize: '24.8 MB',
    type: 'AI',
    score: 82,
    description: 'สร้างขึ้นโดยใช้เครื่องมือสร้างอวตารเชิงพาณิชย์ การซิงค์เสียงและภาพแสดงความผิดปกติในการจัดตำแหน่งเวลาเล็กน้อย และการแสดงออกทางสีหน้ามีความสมมาตรมากเกินไป',
    thumbnailUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
    anomalies: [
      {
        category: 'ความผิดปกติของความสมมาตรบนใบหน้า',
        confidence: 88,
        description: 'ความสมมาตรแบบสองซีกที่ไม่เป็นธรรมชาติในการแสดงออกทางสีหน้า แสดงถึงการขาดการเปลี่ยนแปลงย่อยของกล้ามเนื้อตามธรรมชาติ',
        severity: 'medium'
      },
      {
        category: 'การประสานเสียงกับภาพฟอนิม',
        confidence: 81,
        description: 'การล่าช้าเล็กน้อย (ประมาณ 45 มิลลิวินาที) ระหว่างตำแหน่งริมฝีปากจริงและการระเบิดของความถี่เสียงที่สอดคล้องกัน',
        severity: 'medium'
      },
      {
        category: 'ความเสถียรของตารางพื้นหลัง',
        confidence: 64,
        description: 'เสียงบีบอัดที่ละเอียดอ่อนและตารางคงที่ที่ล็อกอยู่รอบๆ เส้นขอบไหล่',
        severity: 'low'
      }
    ]
  },
  {
    id: 'auth-1',
    name: 'AUTHENTIC_1_vlog_walk.mp4',
    duration: '0:45',
    durationSeconds: 45,
    fileSize: '15.1 MB',
    type: 'Authentic',
    score: 8,
    description: 'วิดีโอนี้มีความเที่ยงตรงสูงและมีการเปลี่ยนแปลงที่เป็นธรรมชาติ การวิเคราะห์ภาพแสดงการสั่นของกล้องตามธรรมชาติ แสงแฟลร์ของเลนส์ตามธรรมชาติ และการเคลื่อนไหวของใบหน้าทางชีวภาพ',
    thumbnailUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=400',
    anomalies: [
      {
        category: 'ความรู้สึกในการเคลื่อนไหวตามธรรมชาติ',
        confidence: 5,
        description: 'การหมุนศีรษะตามธรรมชาติ ไม่ได้ใช้ขั้นตอนวิธี และการปรับเปลี่ยนขนาดเล็กที่ลื่นไหลตามน้ำหนักของกล้อง',
        severity: 'low'
      },
      {
        category: 'ความถี่การกะพริบตาทางชีวภาพ',
        confidence: 4,
        description: 'รูปแบบการกะพริบตาตรงกับช่วงเวลาทางชีวภาพมาตรฐานของมนุษย์ที่มีความแปรปรวนทางสรีรวิทยาคุณภาพสูง',
        severity: 'low'
      },
      {
        category: 'บรรยากาศเสียงตามธรรมชาติ',
        confidence: 6,
        description: 'เสียงตามสภาพแวดล้อมแสดงเสียงสะท้อนตามธรรมชาติ การบดบังของลม และช่วงไดนามิกอนาล็อกเต็มรูปแบบ',
        severity: 'low'
      }
    ]
  },
  {
    id: 'auth-2',
    name: 'AUTHENTIC_2_press_conference.mp4',
    duration: '2:04',
    durationSeconds: 124,
    fileSize: '41.2 MB',
    type: 'Authentic',
    score: 11,
    description: 'การบันทึกเหตุการณ์ข่าวสดความละเอียดสูงที่เป็นของจริง กล้องสตูดิโอ การหักเหของแสงที่สมจริง และพลวัตการพูดทางกายภาพที่แท้จริง',
    thumbnailUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=400',
    anomalies: [
      {
        category: 'การประสานชัตเตอร์ระดับซับพิกเซล',
        confidence: 8,
        description: 'เวลาชัตเตอร์ทางกายภาพสอดคล้องอย่างสมบูรณ์แบบกับแสงสว่างและเงาในสภาพแวดล้อมที่ใช้งานอยู่',
        severity: 'low'
      },
      {
        category: 'ฟิสิกส์ใบหน้าตามธรรมชาติ',
        confidence: 12,
        description: 'ตรวจพบการกระเจิงของแสงใต้ผิวหนังและความโปร่งใสของการไหลเวียนของเลือด ยืนยันการทำงานของหลอดเลือดขนาดเล็กของมนุษย์',
        severity: 'low'
      }
    ]
  }
];
