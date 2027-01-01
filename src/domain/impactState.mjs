export const drawings = ['FF-01', 'EM-01', 'IE-03', 'DS-02', 'RC-01', 'ID-01'];
export const boundary = '原图 IE-03 水吧右端与邻接门洞净距仅 102 mm。若水吧向门洞方向平移 300 mm 且门洞不动，将产生约 198 mm 冲突。邻接门洞碰撞与综合施工可行性仍须 L4 人工复核签字。';

export const replay = [
  { title: '原图基线', text: '对照 IE-03 的原始净距与 EM-01 的点位，核对下列 6 个关联图号。' },
  { title: '模拟水吧 X +300 mm 变更', text: '水吧移动，EM-23 排水漏改，偏差 -300 mm。需同时复核门洞净距。' },
  { title: '排水项修正样本', text: 'EM-23 排水漏改 -300 mm 修正后，L1 偏差 0 mm 仅指该排水点位，门洞冲突仍未解除。' },
];
