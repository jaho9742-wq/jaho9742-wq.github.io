export const profile = {
  portrait: null, // 启用形象照前，先完成脱敏审核并同步更新图片清单。
  contact: '[待填]',
};

export const videos = [{
  title: 'AI 半天做完茶空间全链路',
  cover: 'south_fireplace.jpg',
  description: '记录如何串联多个 AI 与设计环节，在半天内跑通一套茶空间从推演到呈现的完整流程。',
  tools: 'Antigravity · NanoBanana 3 · Codex · G Flow',
  url: 'https://v.douyin.com/BUcOaoQakPQ/',
}];

export const steps = [
  {
    title: '先定结构，再谈风格',
    question: '怎么避免 AI 每次重画都把门框、柱网和邻铺画歪？',
    answer: '先用量房与极简白模定死不可动骨架，再进入视觉表达。',
    tools: 'CAD · 3ds Max', slug: 'catering',
  },
  {
    title: '明确人工接管边界',
    question: '哪些细节不该和模型死磕？',
    answer: '大关系与透视对齐交给 AI，极细小立体字、招牌规范与精确线条直接切人工 PS 矢量收口。',
    tools: 'AI 辅助重绘 · Photoshop', slug: 'catering',
  },
  {
    title: '晚做重活，早查硬伤',
    question: '为什么效果图很好看，一到施工图却装不上？',
    answer: '方案未锁不硬推全套深化；一处水吧或门洞改动，先拉通关联图号查齐冲突再画重活。',
    tools: 'CAD · 双模型审图', slug: 'tea-room',
  },
  {
    title: '把个人经验拆成团队流程',
    question: '把流程教给普通设计师时，怎样减少返工？',
    answer: '绘图与审图在隔离目录分开执行，把隐性判断拆成 15 处实操节点与 37 项验收清单（含 14 项红线）。',
    tools: 'V5 教材 · 验收清单', slug: 'catering',
  },
];

export const photos = {
  sketch: ['stage_01_sketch.jpg', '现场量房手绘'],
  plan: ['stage_02_cad.jpg', '原始结构 CAD 预览'],
  front: ['stage_03_model_front.jpg', '门头正面白模'],
  room: ['stage_03_model_room.jpg', '室内客区白模'],
  flagship: ['stage_04_flagship.jpg', '旗舰版 · 客区'],
  matrix: ['stage_04_matrix.jpg', '矩阵复制版 · 客区'],
  backbar: ['stage_05_backbar.jpg', '后场看吧台'],
  counter: ['stage_05_bar_detail.jpg', '吧台特写'],
  south: ['south_fireplace.jpg', '地下茶室 · 南墙壁炉'],
  north: ['north_bar.jpg', '北墙水吧'],
  detail: ['bar_detail.jpg', '水吧柜体细节'],
  'IE-01': ['ie-01.jpg', 'IE-01 南墙立面'],
  'IE-04': ['ie-04.jpg', 'IE-04'],
  'DR-01': ['dr-01.jpg', 'DR-01'],
  'DS-04': ['ds-04.jpg', 'DS-04'],
  'FF-01': ['ff-01.jpg', 'FF-01 平面关系'],
  'EM-01': ['em-01.jpg', 'EM-01 机电点位'],
  'IE-03': ['ie-03.jpg', 'IE-03 接口位置'],
  'DS-02': ['ds-02.jpg', 'DS-02 节点关系'],
};

export const stages = [
  ['量房手绘', ['sketch'], '现场记录门洞、柱位和净高，核对尺寸关系。'],
  ['原始结构 CAD', ['plan'], '从手绘转到原始结构图，复查中柱、电箱大样和门洞。'],
  ['极简白模', ['front', 'room'], '先固定招牌盒与门框比例，再从入口核对座位、过道和出餐口。'],
  ['一模两风定稿', ['flagship', 'matrix'], '沿用同一套空间骨架，调整灯具、饰面和陈设。'],
  ['吧台细节', ['backbar', 'counter'], '图为定稿效果图。V15 施工级精模的孔位和碰撞测试见下方实测记录。'],
  ['交付边界', ['plan'], '原始结构 CAD 预览，14 页单底图 VPFreeze 终版施工图 PDF 详见完整交接包。'],
];
export const teaGallery = ['south', 'IE-01', 'north', 'detail'];
// 案例 03 仅复用茶室与餐饮定稿细节，过往项目只列文字履历。
export const spacesGallery = [...teaGallery, ...stages[3][1], ...stages[4][1]];
