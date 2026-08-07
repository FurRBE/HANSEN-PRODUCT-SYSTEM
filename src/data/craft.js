/**
 * 工艺与设备数据
 *
 * 工艺照片命名约定（放入 public/设备与工艺过程照片/{品类文件夹}/）：
 *   对应工艺步骤的 key，如 print.jpg / cut.jpg / tape.jpg
 *   - 马克杯 / 水壶：bake-front.jpg、bake-back.jpg、cool.jpg
 *   - 杯垫：press.jpg、cool.jpg
 *   支持 .jpg 或 .png。若某张照片缺失，页面会显示占位框，不影响整体导出。
 * 设备照片（public/设备与工艺过程照片/设备图/）：printer.jpg、press.jpg
 */

export const equipment = {
  printer: {
    label: '热升华打印',
    name: 'EPSON L8508 喷墨打印机',
    note: '专业级喷墨打印 · 色彩还原稳定',
    items: ['热升华墨水', '热升华纸'],
  },
  press: {
    label: '高温转印',
    name: 'xTool 多功能烫画机',
    note: '精准控温 · 一机多用',
    items: ['热压模组', '净烟烘烤模组'],
  },
}

export const consumables = ['高温胶布', '热缩膜', '高温布']

const printStep = {
  key: 'print',
  title: '图案打印',
  desc: '使用 EPSON L8508 喷墨打印机与热升华墨水，在热升华纸上打印尺寸合适的高清图案。',
  photo: '',
}

const cutStep = {
  key: 'cut',
  title: '精准裁切',
  desc: '按照器物表面尺寸裁切图案，预留贴合余量，确保图案完整、居中。',
  photo: '',
}

export const craftByCategory = {
  mug: {
    folder: '马克杯工艺流程照片',
    intro:
      '从一张白胚到一件完整的作品：打印、裁切、贴合，再经两次高温烘烤，让图案永久渗入器物表面。',
    params: [
      { label: '正面烘烤', value: '210°C · 900s' },
      { label: '反面烘烤', value: '210°C · 600s' },
    ],
    highlights: [
      { title: '色彩艳丽', desc: '色彩饱满通透，历久如新' },
      { title: '图案清晰', desc: '细节细腻，边缘干净利落' },
      { title: '耐洗耐用', desc: '可日常洗刷，图案长久附着' },
    ],
    steps: [
      printStep,
      cutStep,
      {
        key: 'tape',
        title: '粘贴固定',
        desc: '以高温胶布将图案平整粘贴于杯体，再附上一层热缩膜，让图案与杯身紧密贴合。',
        photo: '',
      },
      {
        key: 'bake-front',
        title: '正面烘烤',
        desc: '放入 xTool 多功能烫画机净烟烘烤模组，以 210°C 烘烤 900 秒，让色彩充分渗入釉面。',
        photo: '',
      },
      {
        key: 'bake-back',
        title: '反面烘烤',
        desc: '翻面后继续以 210°C 烘烤 600 秒，保证杯体四周图案均匀上色。',
        photo: '',
      },
      {
        key: 'cool',
        title: '冷却成品',
        desc: '取出冷却，图案即永久热印于杯体。颜色艳丽、图案清晰，耐洗刷、久附着。',
        photo: '',
      },
    ],
  },
  kettle: {
    folder: '水壶工艺流程照片',
    intro:
      '从一张白胚到一件完整的作品：打印、裁切、贴合，再经两次高温烘烤，让图案永久渗入壶体表面。',
    params: [
      { label: '正面烘烤', value: '210°C · 900s' },
      { label: '反面烘烤', value: '210°C · 600s' },
    ],
    highlights: [
      { title: '色彩艳丽', desc: '色彩饱满通透，历久如新' },
      { title: '图案清晰', desc: '细节细腻，边缘干净利落' },
      { title: '耐洗耐用', desc: '可日常洗刷，图案长久附着' },
    ],
    steps: [
      printStep,
      cutStep,
      {
        key: 'tape',
        title: '粘贴固定',
        desc: '以高温胶布将图案平整粘贴于壶体，再附上一层热缩膜，让图案与壶身紧密贴合。',
        photo: '',
      },
      {
        key: 'bake-front',
        title: '正面烘烤',
        desc: '放入 xTool 多功能烫画机净烟烘烤模组，以 210°C 烘烤 900 秒，让色彩充分渗入表面。',
        photo: '',
      },
      {
        key: 'bake-back',
        title: '反面烘烤',
        desc: '翻面后继续以 210°C 烘烤 600 秒，保证壶体四周图案均匀上色。',
        photo: '',
      },
      {
        key: 'cool',
        title: '冷却成品',
        desc: '取出冷却，图案即永久热印于壶体。颜色艳丽、图案清晰，耐洗刷、久附着。',
        photo: '',
      },
    ],
  },
  coaster: {
    folder: '杯垫工艺流程照片',
    intro:
      '每一枚杯垫都经过打印、裁切、贴合与高温热压，图案在压力与温度下与印刷层融为一体，耐磨且长久附着。',
    params: [{ label: '热压参数', value: '200°C · 50kg · 60s' }],
    highlights: [
      { title: '色彩艳丽', desc: '色彩饱满通透，历久如新' },
      { title: '图案清晰', desc: '细节细腻，边缘干净利落' },
      { title: '耐磨损', desc: '热压转印，图案耐磨久附着' },
    ],
    steps: [
      printStep,
      cutStep,
      {
        key: 'tape',
        title: '粘贴固定',
        desc: '使用高温胶布将图案平整粘贴在杯垫的光滑印刷层上，确保无气泡、无褶皱。',
        photo: '',
      },
      {
        key: 'press',
        title: '高温热压',
        desc: '置于 xTool 多功能烫画机热压模组，顶部覆盖一张高温布，以 200°C · 50kg · 60s 进行热压。',
        photo: '',
      },
      {
        key: 'cool',
        title: '冷却成品',
        desc: '热压结束待冷却后，图案即热印于杯垫表面。颜色艳丽、图案清晰，耐磨损、久附着。',
        photo: '',
      },
    ],
  },
}
