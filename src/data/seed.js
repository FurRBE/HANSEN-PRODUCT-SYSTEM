/**
 * 初始数据：保留现有 3 类 7 款商品。
 * 首次运行时写入本地数据库；之后的管理操作都在系统界面中完成。
 *
 * 图片引用说明：
 *   - 字符串路径：public 下的静态图片
 *   - { type: 'blob', id }：通过界面上传、存于浏览器本地数据库的图片
 */

const mugCategory = {
  id: 'cat-mug-daily',
  productType: '马克杯',
  ipSeries: '彩铅日常系列',
  manufacturer: '瀚森工作室',
  modules: {
    info: {
      enabled: true,
      overline: 'Basic Info',
      title: '商品信息',
      desc: '',
      specs: [
        { id: 's1', label: '系列', value: '彩铅日常系列' },
        { id: 's2', label: '品类', value: '马克杯' },
        { id: 's3', label: '工艺', value: '热升华转印 · 高温烘烤' },
        { id: 's4', label: '材质', value: '光滑釉面陶瓷' },
        { id: 's5', label: '容量', value: '约 350ml' },
        { id: 's6', label: '规格', value: '口径约 8cm · 高约 9.5cm' },
        { id: 's7', label: '产地', value: '中国' },
      ],
    },
    features: {
      enabled: true,
      overline: 'Highlights',
      title: '工艺亮点',
      items: [
        { id: 'f1', title: '色彩艳丽', desc: '色彩饱满通透，历久如新' },
        { id: 'f2', title: '图案清晰', desc: '细节细腻，边缘干净利落' },
        { id: 'f3', title: '耐洗耐用', desc: '可日常洗刷，图案长久附着' },
      ],
    },
    craft: {
      enabled: true,
      overline: 'The Process',
      title: '工艺流程',
      intro:
        '从一张白胚到一件完整的作品：打印、裁切、贴合，再经两次高温烘烤，让图案永久渗入器物表面。',
      params: [
        { id: 'p1', label: '正面烘烤', value: '210°C · 900s', safeValue: '高温定色' },
        { id: 'p2', label: '反面烘烤', value: '210°C · 600s', safeValue: '均匀着色' },
      ],
      steps: [
        {
          id: 'm1',
          title: '图案打印',
          desc: '使用 EPSON L8508 喷墨打印机与热升华墨水，在热升华纸上打印尺寸合适的高清图案。',
          image: '/设备与工艺过程照片/马克杯工艺流程照片/print.jpg',
          safeDesc:
            '使用 EPSON 喷墨打印机与热升华墨水，在热升华纸上打印尺寸合适的高清图案。',
        },
        {
          id: 'm2',
          title: '精准裁切',
          desc: '按照杯体尺寸裁切图案，预留贴合余量，确保图案完整、居中。',
          image: '/设备与工艺过程照片/马克杯工艺流程照片/cut.jpg',
          safeDesc: '按照器物表面尺寸裁切图案，预留贴合余量，确保图案完整、居中。',
        },
        {
          id: 'm3',
          title: '粘贴固定',
          desc: '以高温胶布将图案平整粘贴于杯体，再附上一层热缩膜，让图案与杯身紧密贴合。',
          image: '/设备与工艺过程照片/马克杯工艺流程照片/tape.jpg',
          safeDesc: '将图案平整贴合于杯体表面，确保紧密平整、无气泡、无褶皱。',
        },
        {
          id: 'm4',
          title: '正面烘烤',
          desc: '放入 xTool 多功能烫画机净烟烘烤模组，以 210°C 烘烤 900 秒，让色彩充分渗入釉面。',
          image: '/设备与工艺过程照片/马克杯工艺流程照片/bake-front.jpg',
          safeDesc: '经过高温烘烤环节，让色彩充分渗入釉面，形成牢固的附着。',
        },
        {
          id: 'm5',
          title: '反面烘烤',
          desc: '翻面后继续以 210°C 烘烤 600 秒，保证杯体四周图案均匀上色。',
          image: '/设备与工艺过程照片/马克杯工艺流程照片/bake-back.jpg',
          safeDesc: '翻面后再次均匀处理，保证图案四周色彩一致、过渡自然。',
        },
        {
          id: 'm6',
          title: '冷却成品',
          desc: '取出冷却，图案即永久热印于杯体。颜色艳丽、图案清晰，耐洗刷、久附着。',
          image: '/设备与工艺过程照片/马克杯工艺流程照片/cool.jpg',
          safeDesc: '冷却后图案即永久附着于杯体。颜色艳丽、图案清晰，耐洗刷、久附着。',
        },
      ],
    },
    equipment: {
      enabled: true,
      overline: 'Equipment',
      title: '设备与耗材',
      intro: '每一件作品，都由专业打印与烫印设备完成，全程可控、稳定复现。',
      devices: [
        {
          id: 'd1',
          label: '热升华打印',
          name: 'EPSON L8508 喷墨打印机',
          note: '专业级喷墨打印 · 色彩还原稳定',
          itemsText: '热升华墨水、热升华纸',
          image: '/设备与工艺过程照片/设备图/printer.jpg',
          safeName: 'EPSON 喷墨打印机',
          safeNote: '专业喷墨打印 · 色彩还原稳定',
          safeItemsText: '专用墨水与打印介质',
        },
        {
          id: 'd2',
          label: '高温转印',
          name: 'xTool 多功能烫画机',
          note: '精准控温 · 一机多用',
          itemsText: '热压模组、净烟烘烤模组',
          image: '/设备与工艺过程照片/设备图/press.jpg',
          safeName: '专业烫画机',
          safeNote: '精准控温 · 稳定转印',
          safeItemsText: '专业烫印模组',
        },
      ],
      consumables: [
        { id: 'c1', value: '高温胶布' },
        { id: 'c2', value: '热缩膜' },
        { id: 'c3', value: '高温布' },
      ],
    },
    footer: {
      enabled: true,
      title: '品牌页脚',
    },
  },
}

const kettleCategory = {
  ...structuredClone(mugCategory),
  id: 'cat-kettle-field',
  productType: '水壶',
  ipSeries: '田野动物系列',
  modules: {
    ...structuredClone(mugCategory.modules),
    info: {
      ...structuredClone(mugCategory.modules.info),
      specs: [
        { id: 'k1', label: '系列', value: '田野动物系列' },
        { id: 'k2', label: '品类', value: '水壶' },
        { id: 'k3', label: '工艺', value: '热升华转印 · 高温烘烤' },
        { id: 'k4', label: '材质', value: '光滑釉面陶瓷壶身' },
        { id: 'k5', label: '容量', value: '约 500ml' },
        { id: 'k6', label: '规格', value: '壶高约 20cm' },
        { id: 'k7', label: '产地', value: '中国' },
      ],
    },
    craft: {
      ...structuredClone(mugCategory.modules.craft),
      intro:
        '从一张白胚到一件完整的作品：打印、裁切、贴合，再经两次高温烘烤，让图案永久渗入壶体表面。',
      steps: mugCategory.modules.craft.steps.map((step, i) => ({
        ...step,
        id: `kt${i + 1}`,
        desc: step.desc.replace('杯体', '壶体').replace('杯身', '壶身'),
        image: `/设备与工艺过程照片/水壶工艺流程照片/${step.image.split('/').pop()}`,
      })),
    },
    equipment: {
      ...structuredClone(mugCategory.modules.equipment),
      devices: [
        {
          ...mugCategory.modules.equipment.devices[0],
          id: 'kd1',
          image: '/设备与工艺过程照片/设备图/printer.jpg',
        },
        {
          ...mugCategory.modules.equipment.devices[1],
          id: 'kd2',
          image: '/设备与工艺过程照片/设备图/press.jpg',
        },
      ],
    },
  },
}

const coasterCategory = {
  id: 'cat-coaster-field',
  productType: '杯垫',
  ipSeries: '田野动物系列',
  manufacturer: '瀚森工作室',
  modules: {
    info: {
      enabled: true,
      overline: 'Basic Info',
      title: '商品信息',
      desc: '',
      specs: [
        { id: 'c1', label: '系列', value: '田野动物系列' },
        { id: 'c2', label: '品类', value: '杯垫' },
        { id: 'c3', label: '工艺', value: '热升华转印 · 高温热压' },
        { id: 'c4', label: '材质', value: '陶瓷（光滑印刷层）' },
        { id: 'c5', label: '尺寸', value: '直径约 10cm' },
        { id: 'c6', label: '厚度', value: '约 6mm' },
        { id: 'c7', label: '产地', value: '中国' },
      ],
    },
    features: {
      enabled: true,
      overline: 'Highlights',
      title: '工艺亮点',
      items: [
        { id: 'f1', title: '色彩艳丽', desc: '色彩饱满通透，历久如新' },
        { id: 'f2', title: '图案清晰', desc: '细节细腻，边缘干净利落' },
        { id: 'f3', title: '耐磨损', desc: '热压转印，图案耐磨久附着' },
      ],
    },
    craft: {
      enabled: true,
      overline: 'The Process',
      title: '工艺流程',
      intro:
        '每一枚杯垫都经过打印、裁切、贴合与高温热压，图案在压力与温度下与印刷层融为一体，耐磨且长久附着。',
      params: [
        {
          id: 'p1',
          label: '热压参数',
          value: '200°C · 50kg · 60s',
          safeValue: '精准热压',
        },
      ],
      steps: [
        {
          id: 'c1',
          title: '图案打印',
          desc: '使用 EPSON L8508 喷墨打印机与热升华墨水，在热升华纸上打印尺寸合适的高清图案。',
          image: '/设备与工艺过程照片/杯垫工艺流程照片/print.jpg',
          safeDesc:
            '使用 EPSON 喷墨打印机与热升华墨水，在热升华纸上打印尺寸合适的高清图案。',
        },
        {
          id: 'c2',
          title: '精准裁切',
          desc: '按照杯垫尺寸裁切图案，预留贴合余量，确保图案完整、居中。',
          image: '/设备与工艺过程照片/杯垫工艺流程照片/cut.jpg',
          safeDesc: '按照器物表面尺寸裁切图案，预留贴合余量，确保图案完整、居中。',
        },
        {
          id: 'c3',
          title: '粘贴固定',
          desc: '使用高温胶布将图案平整粘贴在杯垫的光滑印刷层上，确保无气泡、无褶皱。',
          image: '/设备与工艺过程照片/杯垫工艺流程照片/tape.jpg',
          safeDesc: '将图案平整贴合于杯垫印刷层表面，确保无气泡、无褶皱。',
        },
        {
          id: 'c4',
          title: '高温热压',
          desc: '置于 xTool 多功能烫画机热压模组，顶部覆盖一张高温布，以 200°C · 50kg · 60s 进行热压。',
          image: '/设备与工艺过程照片/杯垫工艺流程照片/press.jpg',
          safeDesc: '经过精准热压环节，让图案与杯垫表面牢固融合、经久耐用。',
        },
        {
          id: 'c5',
          title: '冷却成品',
          desc: '热压结束待冷却后，图案即热印于杯垫表面。颜色艳丽、图案清晰，耐磨损、久附着。',
          image: '/设备与工艺过程照片/杯垫工艺流程照片/cool.jpg',
          safeDesc: '冷却后图案即永久附着于杯垫表面。颜色艳丽、图案清晰，耐磨损、久附着。',
        },
      ],
    },
    equipment: {
      enabled: true,
      overline: 'Equipment',
      title: '设备与耗材',
      intro: '每一件作品，都由专业打印与烫印设备完成，全程可控、稳定复现。',
      devices: [
        {
          id: 'd1',
          label: '热升华打印',
          name: 'EPSON L8508 喷墨打印机',
          note: '专业级喷墨打印 · 色彩还原稳定',
          itemsText: '热升华墨水、热升华纸',
          image: '/设备与工艺过程照片/设备图/printer.jpg',
          safeName: 'EPSON 喷墨打印机',
          safeNote: '专业喷墨打印 · 色彩还原稳定',
          safeItemsText: '专用墨水与打印介质',
        },
        {
          id: 'd2',
          label: '高温转印',
          name: 'xTool 多功能烫画机',
          note: '精准控温 · 一机多用',
          itemsText: '热压模组、净烟烘烤模组、高温布',
          image: '/设备与工艺过程照片/设备图/press.jpg',
          safeName: '专业烫画机',
          safeNote: '精准控温 · 稳定转印',
          safeItemsText: '专业烫印模组',
        },
      ],
      consumables: [
        { id: 'c1', value: '高温胶布' },
        { id: 'c2', value: '高温布' },
      ],
    },
    footer: {
      enabled: true,
      title: '品牌页脚',
    },
  },
}

export const seedCategories = [mugCategory, kettleCategory, coasterCategory]

export const seedProducts = [
  {
    id: 'prod-mug-go',
    categoryId: 'cat-mug-daily',
    name: '马克杯 · 加油！',
    subtitle: '把一句「加油」，印进每一个清晨',
    image: '/images/products/mug-go.jpg',
    desc: '彩铅质感的笔触与手写字体，让日常的一杯水也有了温度。杯身图案经高温烘烤永久附着，陪伴每一次工作与学习。',
  },
  {
    id: 'prod-mug-morning',
    categoryId: 'cat-mug-daily',
    name: '马克杯 · 早上好！',
    subtitle: '用一杯早安的温度，开启新的一天',
    image: '/images/products/mug-morning.jpg',
    desc: '手绘彩铅的温柔笔触，配上一句问候。图案经高温烘烤永久附着于杯身，耐洗刷、久附着，让每个清晨都有好心情。',
  },
  {
    id: 'prod-mug-welcome',
    categoryId: 'cat-mug-daily',
    name: '马克杯 · 欢迎！',
    subtitle: '一句「欢迎」，是家里最温柔的仪式感',
    image: '/images/products/mug-welcome.jpg',
    desc: '为到访的友人递上一杯热茶，杯身上的问候就是最好的开场。图案清晰细腻，永久附着，经得起日日使用。',
  },
  {
    id: 'prod-kettle-tea',
    categoryId: 'cat-kettle-field',
    name: '水壶 · 下午茶',
    subtitle: '为下午茶时光，准备一壶好心情',
    image: '/images/products/kettle-tea.jpg',
    desc: '田野里的小动物们围坐一桌，把下午茶的热闹留在壶身上。图案环绕壶体一周，经高温烘烤永久附着，耐洗刷、久附着。',
  },
  {
    id: 'prod-kettle-nap',
    categoryId: 'cat-kettle-field',
    name: '水壶 · 午休',
    subtitle: '让午后的一壶水，也带着悠闲的节奏',
    image: '/images/products/kettle-nap.jpg',
    desc: '小动物们打盹的午后，安静又治愈。图案经两次高温烘烤均匀附着于壶身，色彩饱满、经久耐用，为慢下来的时光添一点趣味。',
  },
  {
    id: 'prod-coaster-banquet',
    categoryId: 'cat-coaster-field',
    name: '杯垫 · 宴会',
    subtitle: '一席宴会，连杯垫都讲究',
    image: '/images/products/coaster-banquet.jpg',
    desc: '小动物们的宴会热闹非凡，也为你的桌面添一份仪式感。图案经高温热压与印刷层融为一体，耐磨损、久附着。',
  },
  {
    id: 'prod-coaster-orchard',
    categoryId: 'cat-coaster-field',
    name: '杯垫 · 苹果园',
    subtitle: '把苹果园的丰收，留在桌面上',
    image: '/images/products/coaster-orchard.jpg',
    desc: '满载苹果的小推车，把丰收的喜悦带回桌前。图案经高温热压牢固附着，耐磨损、久附着，日常使用无忧。',
  },
]
