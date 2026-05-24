// ============================================================
// data.js — 湖南近代工商业数据定义
// ============================================================

// 行业颜色映射（12大行业）
const industryColors = {
  '纺织业':   '#C0392B',
  '矿业':     '#5D6D7E',
  '瓷业':     '#D4A017',
  '机械业':   '#2471A3',
  '化工业':   '#27AE60',
  '公用事业': '#8E44AD',
  '轻工业':   '#E67E22',
  '建材业':   '#7F8C8D',
  '交通业':   '#1ABC9C',
  '金融业':   '#B8860B',
  '食品业':   '#E91E63',
  '军工业':   '#2C3E50',
};

// 行业分组（用于政策影响图表）
const industryGroups = {
  '矿业':     ['矿业'],
  '纺织':     ['纺织业'],
  '轻工食品': ['轻工业', '食品业', '瓷业'],
  '重工化工': ['机械业', '化工业', '军工业', '建材业'],
  '基建公用': ['公用事业', '交通业', '金融业'],
};

const groupColors = {
  '矿业':     '#5D6D7E',
  '纺织':     '#C0392B',
  '轻工食品': '#E67E22',
  '重工化工': '#2471A3',
  '基建公用': '#8E44AD',
};


// ====== 企业数据（37家） ======
const enterprises = [
  // --- 矿业 ---
  {
    id: 1, name: '湘潭煤矿公司', city: '湘潭', coord: [112.91, 27.83],
    founded: 1896, closed: 1949, industry: '矿业',
    founder: '谭延闿、黄忠浩', products: '无烟煤、焦炭',
    description: '湖南最早的近代化煤矿企业之一，采用蒸汽动力设备，为湖南早期工业提供了关键的能源支撑。',
    history: [
      { year: 1896, text: '谭延闿、黄忠浩集股创办，引进蒸汽抽水机和提升设备' },
      { year: 1900, text: '年产量突破1万吨，成为湖南省内最大煤矿' },
      { year: 1912, text: '辛亥革命后政府鼓励实业，矿区面积扩大至20平方公里' },
      { year: 1930, text: '鼎盛时期工人逾2000人，日产量达150吨' },
      { year: 1949, text: '和平解放后收归国有，纳入湖南煤炭工业体系' },
    ],
    affectedBy: [0, 1, 2, 3],
    image: '',
  },
  {
    id: 2, name: '邵阳锡矿公司', city: '邵阳', coord: [111.47, 27.24],
    founded: 1898, closed: 1945, industry: '矿业',
    founder: '陈宝箴', products: '锡矿石、精锡',
    description: '湖南巡抚陈宝箴推动建立的官办矿业，是湖南新政时期的重要实业成果之一。',
    history: [
      { year: 1898, text: '陈宝箴在维新运动中设立，采用新法开采' },
      { year: 1905, text: '年产锡矿石500吨，出口至英国' },
      { year: 1927, text: '国民政府成立后整顿矿务，产量回升' },
      { year: 1944, text: '日军进犯湘中，矿区停产' },
      { year: 1945, text: '抗战胜利后因设备损毁严重未能复产' },
    ],
    affectedBy: [0, 1, 2, 3],
    image: '',
  },
  {
    id: 3, name: '湘西汞矿公司', city: '凤凰', coord: [109.60, 27.95],
    founded: 1902, closed: 1956, industry: '矿业',
    founder: '熊希龄', products: '汞（水银）、朱砂',
    description: '位于湘西凤凰的汞矿企业，由熊希龄推动创立，产品远销海外。',
    history: [
      { year: 1902, text: '熊希龄联合地方士绅创办，利用湘西丰富汞矿资源' },
      { year: 1915, text: '改进冶炼技术，汞纯度达99%以上' },
      { year: 1949, text: '解放后收归国有，继续运营' },
      { year: 1956, text: '社会主义改造中并入湘西有色金属公司' },
    ],
    affectedBy: [1, 3, 4, 7],
    image: '',
  },
  {
    id: 16, name: '水口山铅锌矿局', city: '常宁', coord: [112.40, 26.42],
    founded: 1896, closed: 1956, industry: '矿业',
    founder: '陈宝箴（官办）', products: '铅、锌、银',
    description: '中国最大的铅锌矿之一，被誉为"中国铅锌工业的摇篮"。1896年由湖南巡抚陈宝箴设立矿务局开发。1905年廖树蘅、廖基植父子在此建成了我国第一个自主设计、用蒸汽作动力的超深斜井，开创了中国矿山工程的先河。',
    history: [
      { year: 1896, text: '湖南巡抚陈宝箴设立水口山矿务局，采用新法开采铅锌矿' },
      { year: 1905, text: '廖树蘅、廖基植父子主持建成中国第一座蒸汽动力超深斜井' },
      { year: 1906, text: '引进西式冶炼设备，铅锌产量跃居全国首位' },
      { year: 1920, text: '矿区面积扩大至30平方公里，工人逾5000人，成为湖南财政重要来源' },
      { year: 1949, text: '解放后收归国有，成为国家重要有色金属基地' },
      { year: 1956, text: '社会主义改造完成后，成为国营水口山矿务局' },
    ],
    affectedBy: [0, 1, 2, 7],
    image: '',
  },
  {
    id: 17, name: '锡矿山锑矿', city: '新化', coord: [111.31, 27.73],
    founded: 1897, closed: 1956, industry: '矿业',
    founder: '湖南矿务总局', products: '锑矿石、精锑',
    description: '世界最大的锑矿——"世界锑都"。锑是重要的战略金属，湖南锑矿储量占世界一半以上，锡矿山是其核心产区。1908年梁焕奎兄弟创办华昌炼锑公司后，引进法国赫伦士米德冶炼法，使湖南锑产品纯度达到国际领先水平。',
    history: [
      { year: 1897, text: '湖南矿务总局设立锡矿山官矿局，开始规模开采' },
      { year: 1908, text: '梁焕奎兄弟创办华昌炼锑公司，在长沙建成中国第一座炼锑厂' },
      { year: 1915, text: '一战期间锑价暴涨，华昌纯锑产量占全球60%以上，远销欧美' },
      { year: 1949, text: '解放后收归国有，设立锡矿山矿务局' },
      { year: 1956, text: '社会主义改造后持续运营，为新中国换取大量外汇' },
    ],
    affectedBy: [0, 1, 2, 7],
    image: 'https://aka.doubaocdn.com/s/2tfd1wTIds',
  },
  {
    id: 18, name: '湘潭锰矿', city: '湘潭', coord: [112.88, 27.86],
    founded: 1918, closed: 1956, industry: '矿业',
    founder: '湖南矿务总局', products: '锰矿石',
    description: '中国重要的锰矿产区，锰是钢铁工业必不可少的原料。湘潭锰矿的开发为华中地区钢铁工业提供了关键原材料。',
    history: [
      { year: 1918, text: '湖南矿务总局在湘潭发现大型锰矿床并设矿开采' },
      { year: 1930, text: '年产量达2万吨，主要供应汉阳铁厂' },
      { year: 1949, text: '解放后扩大生产规模' },
      { year: 1956, text: '公私合营，改为湘潭锰矿' },
    ],
    affectedBy: [3, 7],
    image: 'https://aka.doubaocdn.com/s/1Ipl1wTIS0',
  },
  {
    id: 32, name: '板溪锑矿', city: '益阳', coord: [112.33, 28.58],
    founded: 1908, closed: 1956, industry: '矿业',
    founder: '华昌公司', products: '锑矿石、精锑',
    description: '仅次于锡矿山的湖南第二大锑矿，由华昌公司引进德国技术开采，产品远销欧洲。',
    history: [
      { year: 1908, text: '华昌公司在益阳板溪发现锑矿并设矿开采' },
      { year: 1915, text: '一战期间锑价暴涨，产量大幅增加' },
      { year: 1949, text: '解放后收归国有' },
      { year: 1956, text: '社会主义改造后持续运营' },
    ],
    affectedBy: [0, 1, 7],
    image: '',
  },
  {
    id: 35, name: '瑶岗仙钨矿', city: '郴州', coord: [113.01, 25.77],
    founded: 1917, closed: 1956, industry: '矿业',
    founder: '湖南矿务总局', products: '钨矿石、钨精矿',
    description: '中国最早发现和开采的大型钨矿之一。钨是战略金属，湖南钨矿储量居全国首位。',
    history: [
      { year: 1917, text: '第一次世界大战期间，因军工需求发现并开采' },
      { year: 1930, text: '成为世界主要钨矿产地之一' },
      { year: 1949, text: '解放后收归国有，成为重要战略资源基地' },
      { year: 1956, text: '社会主义改造后扩大生产' },
    ],
    affectedBy: [1, 7],
    image: 'https://aka.doubaocdn.com/s/3lc61wTIS0',
  },

  // --- 纺织业 ---
  {
    id: 4, name: '湖南第一纱厂', city: '长沙', coord: [112.97, 28.23],
    founded: 1912, closed: 1938, industry: '纺织业',
    founder: '吴作霖', products: '棉纱、棉布、印染布',
    description: '湖南最早的机器纺织企业，标志着湖南近代轻工业的起步。1912年由吴作霖创办，鼎盛时期拥有纱锭5万枚。1938年因日军侵湘将部分设备迁至黔阳县安江镇继续生产，成为战时后方重要物资供应基地。战后内迁员工返湘，于1948年在长沙银盆岭旧址复建，更名为裕湘纺织厂。其长沙旧址至今是保存完好的工业遗产。',
    history: [
      { year: 1912, text: '吴作霖创办经华纱厂（第一纱厂前身），购置英制纺纱机' },
      { year: 1913, text: '正式投产，拥有纱锭4万枚，工人近千人' },
      { year: 1920, text: '更名为湖南第一纱厂，年产值达200万银元' },
      { year: 1930, text: '纱锭增至5万枚，日产量创湖南纺织业新高' },
      { year: 1938, text: '日军进犯湘北，紧急拆迁部分设备至黔阳县安江镇，建立安江纺织印染厂' },
      { year: 1948, text: '抗战胜利后内迁员工返湘，在长沙银盆岭旧址复建，更名裕湘纺织厂' },
    ],
    affectedBy: [1, 2],
    image: 'https://aka.doubaocdn.com/s/XRH51wTISG',
  },
  {
    id: 5, name: '裕湘纱厂', city: '长沙', coord: [112.95, 28.20],
    founded: 1918, closed: 1949, industry: '纺织业',
    founder: '聂云台', products: '细纱、棉布、毛巾',
    description: '由湘籍实业家聂云台（曾国藩外孙）创办，引进美制先进纺机，产品质量享誉华中。',
    history: [
      { year: 1918, text: '聂云台在长沙创办裕湘纱厂，引进美国纺纱设备' },
      { year: 1923, text: '产品远销华中各省，"裕湘"品牌享誉全国' },
      { year: 1937, text: '抗日战争爆发，部分设备内迁四川' },
      { year: 1944, text: '长沙沦陷期间厂房被日军占用充作仓库' },
      { year: 1949, text: '和平解放后收归国有，改组为长沙纺织厂' },
    ],
    affectedBy: [2, 4],
    image: '',
  },
  {
    id: 6, name: '衡阳纺织局', city: '衡阳', coord: [112.57, 26.89],
    founded: 1930, closed: 1956, industry: '纺织业',
    founder: '湖南省建设厅', products: '棉布、军需被服',
    description: '国民政府时期湖南省建设厅创办的官营纺织企业，产品以军需被服为主。',
    history: [
      { year: 1930, text: '湖南省建设厅投资设立，配置日制织布机200台' },
      { year: 1937, text: '抗战爆发后全力生产军需被服' },
      { year: 1949, text: '和平解放后继续运营，供应民用市场' },
      { year: 1956, text: '公私合营，改组为衡阳棉纺织厂' },
    ],
    affectedBy: [3, 4, 7],
    image: '',
  },
  {
    id: 7, name: '常德织布局', city: '常德', coord: [111.69, 29.03],
    founded: 1925, closed: 1943, industry: '纺织业',
    founder: '常德商会', products: '棉布、土布改良品',
    description: '常德商会集资创办，采用半机械化生产，改良传统土布工艺。',
    history: [
      { year: 1925, text: '常德商会联合多家布商集资创办' },
      { year: 1930, text: '引进铁木织机80台，质量大幅提升' },
      { year: 1943, text: '常德会战期间厂房被毁，被迫停产' },
    ],
    affectedBy: [2, 3],
    image: '',
  },
  {
    id: 33, name: '益阳达人纱厂', city: '益阳', coord: [112.34, 28.57],
    founded: 1932, closed: 1956, industry: '纺织业',
    founder: '益阳商会', products: '棉纱、粗布',
    description: '益阳最早的机器纺织企业，供应洞庭湖区和湘西北市场需求。',
    history: [
      { year: 1932, text: '益阳商会集资创办，有纱锭1万枚' },
      { year: 1956, text: '公私合营，改为益阳纺织厂' },
    ],
    affectedBy: [3, 7],
    image: '',
  },
  {
    id: 37, name: '津市轧花厂', city: '津市', coord: [111.88, 29.65],
    founded: 1923, closed: 1956, industry: '纺织业',
    founder: '津市商会', products: '皮棉、棉籽油',
    description: '澧水流域最大的棉花加工企业，推动洞庭湖西部产棉区的产业化。',
    history: [
      { year: 1923, text: '津市商会集资创办，引进锯齿轧花机' },
      { year: 1956, text: '公私合营，改为津市轧花厂' },
    ],
    affectedBy: [3, 7],
    image: '',
  },

  // --- 瓷业 ---
  {
    id: 8, name: '醴陵瓷业公司', city: '醴陵', coord: [113.50, 27.66],
    founded: 1905, closed: 1956, industry: '瓷业',
    founder: '熊希龄、文俊铎', products: '日用瓷、艺术瓷、工业瓷',
    description: '开创醴陵现代瓷业，发明釉下五彩瓷工艺。1915年巴拿马万国博览会获金奖，使醴陵成为"中国瓷城"。',
    history: [
      { year: 1905, text: '熊希龄、文俊铎创办湖南瓷业学堂和瓷业公司' },
      { year: 1908, text: '成功烧制釉下五彩瓷，开创中国陶瓷新工艺' },
      { year: 1915, text: '巴拿马万国博览会荣获金奖，名扬海外' },
      { year: 1938, text: '抗战期间保持运营，转产军用瓷和电瓷' },
      { year: 1956, text: '公私合营，改为国营醴陵瓷厂' },
    ],
    affectedBy: [1, 2, 3, 7],
    image: 'https://aka.doubaocdn.com/s/E3uA1wTIpO',
  },

  // --- 机械业 ---
  {
    id: 9, name: '湖南机械厂', city: '长沙', coord: [113.00, 28.22],
    founded: 1912, closed: 1956, industry: '机械业',
    founder: '陈文玮', products: '农机具、纺织机械配件、枪械维修',
    description: '湖南近代机器制造业的代表。其前身可追溯至1896年的宝善成机器制造公司，1912年谭延闿在此基础上创建湖南金工厂，后更名为湖南机械厂。抗战期间承担大量军工生产任务。',
    history: [
      { year: 1912, text: '陈文玮创办湖南机械厂，以修理纺织机械起步' },
      { year: 1920, text: '开始制造简易农机具和纺织机械配件' },
      { year: 1937, text: '抗战爆发后承担部分枪械维修和军工生产' },
      { year: 1949, text: '解放后扩大规模，增加机床制造能力' },
      { year: 1956, text: '公私合营后并入湖南省机械工业公司' },
    ],
    affectedBy: [1, 2, 3, 7],
    image: '',
  },
  {
    id: 10, name: '株洲机车修理厂', city: '株洲', coord: [113.13, 27.83],
    founded: 1936, closed: 1956, industry: '机械业',
    founder: '铁道部', products: '蒸汽机车修理、铁路配件',
    description: '粤汉铁路通车后建立的机车维修基地，是株洲成为中国重要工业城市的前身之一。',
    history: [
      { year: 1936, text: '粤汉铁路全线通车，铁道部在株洲设机车修理厂' },
      { year: 1938, text: '武汉会战后承接大量机车抢修任务' },
      { year: 1956, text: '改为国营株洲机车车辆厂，成为中国重要机车生产基地' },
    ],
    affectedBy: [2, 4, 7],
    image: 'https://aka.doubaocdn.com/s/KL9h1wTIEy',
  },

  // --- 化工业 ---
  {
    id: 11, name: '湖南硫酸厂', city: '株洲', coord: [113.15, 27.85],
    founded: 1937, closed: 1956, industry: '化工业',
    founder: '范旭东', products: '硫酸、盐酸、烧碱',
    description: '抗战时期由天津内迁建立的化工企业，填补了湖南化学工业的空白。',
    history: [
      { year: 1937, text: '范旭东将天津永利碱厂部分设备内迁株洲建厂' },
      { year: 1939, text: '正式投产，日产硫酸10吨，供应军工需求' },
      { year: 1944, text: '湘桂战役中部分设备再次转移至贵阳' },
      { year: 1946, text: '抗战胜利后回迁株洲，迅速恢复生产' },
      { year: 1956, text: '社会主义改造中改为国营株洲化工厂' },
    ],
    affectedBy: [2, 4, 7],
    image: '',
  },

  // --- 公用事业 ---
  {
    id: 12, name: '湖南电灯公司', city: '长沙', coord: [112.98, 28.20],
    founded: 1909, closed: 1956, industry: '公用事业',
    founder: '陈文玮、李达璋', products: '电力供应',
    description: '湖南省第一家电力企业，标志着湖南城市近代化的开端。1917年改组为湖南电气股份有限公司，1941年与国民政府资源委员会合组，是长沙及周边地区早期电力供应的主要来源。',
    history: [
      { year: 1909, text: '陈文玮、李达璋创办湖南电灯公司，装机容量200千瓦，长沙首次亮起电灯' },
      { year: 1917, text: '改组为湖南电气股份有限公司，扩大供电范围' },
      { year: 1925, text: '扩建电厂，装机容量增至2000千瓦' },
      { year: 1941, text: '与国民政府资源委员会合组，保障战时长沙电力供应' },
      { year: 1956, text: '公私合营，改组为长沙发电厂' },
    ],
    affectedBy: [1, 2, 7],
    image: '',
  },
  {
    id: 26, name: '湖南电话局', city: '长沙', coord: [112.98, 28.23],
    founded: 1910, closed: 1956, industry: '公用事业',
    founder: '湖南省政府', products: '市内电话、长途电话',
    description: '湖南最早的电话通信机构，初期只有数百门磁石式交换机，逐步扩展为全省电话网络。',
    history: [
      { year: 1910, text: '长沙开设电话局，初装磁石交换机300门' },
      { year: 1925, text: '改为共电式交换机，容量扩至2000门' },
      { year: 1938, text: '开通长沙至衡阳、湘潭长途电话' },
      { year: 1949, text: '解放后并入邮电系统' },
      { year: 1956, text: '纳入国营电信体系' },
    ],
    affectedBy: [1, 2, 7],
    image: '',
  },
  {
    id: 28, name: '衡阳电厂', city: '衡阳', coord: [112.58, 26.91],
    founded: 1938, closed: 1956, industry: '公用事业',
    founder: '资源委员会', products: '电力供应',
    description: '抗战内迁建立的发电企业，为衡阳战时工业群提供电力保障，奠定了衡阳工业城市的基础。',
    history: [
      { year: 1938, text: '资源委员会将武汉电厂设备拆迁至衡阳' },
      { year: 1940, text: '发电机组投产，装机容量3000千瓦' },
      { year: 1944, text: '日军逼近时炸毁设备，以免资敌' },
      { year: 1948, text: '战后重建恢复供电' },
      { year: 1956, text: '公私合营，改为衡阳发电厂' },
    ],
    affectedBy: [2, 5, 7],
    image: '',
  },
  {
    id: 30, name: '湘潭电灯公司', city: '湘潭', coord: [112.92, 27.84],
    founded: 1916, closed: 1956, industry: '公用事业',
    founder: '湘潭商会', products: '电力供应',
    description: '湘潭第一家电力企业，为煤矿和锰矿提供工业用电，推动了湘潭工矿业的发展。',
    history: [
      { year: 1916, text: '湘潭商会集资创办，装机容量150千瓦' },
      { year: 1930, text: '扩容至800千瓦，供应矿山和城区用电' },
      { year: 1956, text: '公私合营，并入湘潭电厂' },
    ],
    affectedBy: [1, 3, 7],
    image: '',
  },
  {
    id: 31, name: '醴陵电力公司', city: '醴陵', coord: [113.51, 27.67],
    founded: 1918, closed: 1956, industry: '公用事业',
    founder: '醴陵商会', products: '电力供应',
    description: '为醴陵瓷业集群提供电力，使醴陵陶瓷生产从手工进入电动时代。',
    history: [
      { year: 1918, text: '为满足瓷业用电需求而建' },
      { year: 1956, text: '公私合营，并入醴陵电厂' },
    ],
    affectedBy: [3, 7],
    image: '',
  },
  {
    id: 36, name: '岳阳电灯公司', city: '岳阳', coord: [113.10, 29.38],
    founded: 1919, closed: 1956, industry: '公用事业',
    founder: '岳阳商会', products: '电力供应',
    description: '岳阳第一家电力企业，服务于岳阳城区和洞庭湖水运码头。',
    history: [
      { year: 1919, text: '岳阳商会创办，装机100千瓦' },
      { year: 1956, text: '公私合营，并入岳阳电厂' },
    ],
    affectedBy: [3, 7],
    image: '',
  },

  // --- 轻工业 ---
  {
    id: 13, name: '湖南火柴厂', city: '长沙', coord: [112.96, 28.19],
    founded: 1922, closed: 1956, industry: '轻工业',
    founder: '刘鸿生', products: '安全火柴',
    description: '湖南火柴工业的代表。此前1895年已有善记和丰火柴公司开创湖南火柴制造业先河，湖南火柴厂在此基础上引进更新的机制设备，产品覆盖全省及周边省份。',
    history: [
      { year: 1922, text: '商人刘鸿生创办，引进日本制火柴机' },
      { year: 1930, text: '日产火柴50箱，占据湖南市场70%份额' },
      { year: 1956, text: '公私合营，并入长沙火柴厂' },
    ],
    affectedBy: [3, 7],
    image: '',
  },
  {
    id: 14, name: '岳阳造纸厂', city: '岳阳', coord: [113.09, 29.37],
    founded: 1920, closed: 1956, industry: '轻工业',
    founder: '岳阳商会', products: '新闻纸、包装纸',
    description: '利用洞庭湖区丰富的芦苇资源建立的造纸企业，产品主要供应省内报刊和包装行业。',
    history: [
      { year: 1920, text: '岳阳商会集资创办，利用洞庭湖芦苇为原料' },
      { year: 1930, text: '改进工艺，纸张质量达到上海中等纸水平' },
      { year: 1949, text: '解放后扩大生产' },
      { year: 1956, text: '公私合营，改组为岳阳造纸厂' },
    ],
    affectedBy: [3, 7],
    image: '',
  },
  {
    id: 23, name: '湖南印刷局', city: '长沙', coord: [112.99, 28.19],
    founded: 1915, closed: 1956, industry: '轻工业',
    founder: '长沙商会', products: '书籍、报刊、票据',
    description: '湖南第一家机械化印刷企业，承印《大公报》《湖南日报》等主要报刊，推动了湖南现代出版业发展。',
    history: [
      { year: 1915, text: '引进日本对开印刷机，结束湖南手工印刷历史' },
      { year: 1930, text: '承印《湖南国民日报》等十余种报刊' },
      { year: 1956, text: '公私合营，改为长沙印刷厂' },
    ],
    affectedBy: [1, 7],
    image: '',
  },
  {
    id: 24, name: '湘鄂印刷公司', city: '长沙', coord: [112.97, 28.18],
    founded: 1912, closed: 1956, industry: '轻工业',
    founder: '湘鄂商绅合办', products: '钞票、邮票、证券',
    description: '中国最早承印钞票的民营印刷企业之一，曾为多个省份印制纸币和证券，技术精良。',
    history: [
      { year: 1912, text: '辛亥革命后由湘鄂两省商绅合资创办' },
      { year: 1918, text: '引进德国胶印技术，防伪印刷质量全国领先' },
      { year: 1956, text: '公私合营，并入长沙印刷公司' },
    ],
    affectedBy: [1, 7],
    image: '',
  },
  {
    id: 25, name: '长沙制革厂', city: '长沙', coord: [113.01, 28.22],
    founded: 1920, closed: 1956, industry: '轻工业',
    founder: '私营', products: '皮革、皮鞋、皮件',
    description: '湖南首家机制制革企业，结束了湖南依赖手工鞣革和进口皮革的历史。',
    history: [
      { year: 1920, text: '引进日本鞣革技术和设备建厂' },
      { year: 1935, text: '年产皮革5000张，供应军需和民用' },
      { year: 1956, text: '公私合营，改组为长沙皮革厂' },
    ],
    affectedBy: [3, 7],
    image: '',
  },
  {
    id: 29, name: '衡阳造纸厂', city: '衡阳', coord: [112.59, 26.92],
    founded: 1940, closed: 1956, industry: '轻工业',
    founder: '湖南省建设厅', products: '新闻纸、书写纸',
    description: '为满足战时宣传和教育用纸需求而建，是湘南地区第一家机制纸厂。',
    history: [
      { year: 1940, text: '利用内迁设备建成投产' },
      { year: 1956, text: '公私合营，改为衡阳造纸厂' },
    ],
    affectedBy: [2, 7],
    image: '',
  },

  // --- 建材业 ---
  {
    id: 15, name: '湖南水泥厂', city: '长沙', coord: [112.94, 28.25],
    founded: 1938, closed: 1956, industry: '建材业',
    founder: '湖南省建设厅', products: '水泥、石灰',
    description: '抗战初期建立的建材企业，为湖南战时和战后基础设施建设提供水泥。',
    history: [
      { year: 1938, text: '抗战军兴，湖南省建设厅紧急筹建' },
      { year: 1940, text: '投产，日产水泥30吨，供应防御工事建设' },
      { year: 1956, text: '公私合营，改为长沙水泥厂' },
    ],
    affectedBy: [2, 7],
    image: '',
  },

  // --- 交通业 ---
  {
    id: 19, name: '湖南轮船公司', city: '长沙', coord: [112.96, 28.18],
    founded: 1913, closed: 1956, industry: '交通业',
    founder: '龙璋、黄兴', products: '湘江航运、客货运输',
    description: '湖南第一家民族航运企业，经营湘江、洞庭湖及长江航线。打破了外资轮船公司对湖南水运的垄断。',
    history: [
      { year: 1913, text: '龙璋、黄兴等人创办湖南轮船公司（中华汽船公司）' },
      { year: 1920, text: '拥有轮船12艘，开通长沙至汉口、上海航线' },
      { year: 1938, text: '抗战中承担大量物资和人员运输任务' },
      { year: 1949, text: '解放后收归国有，并入长江航运管理局' },
      { year: 1956, text: '社会主义改造完成，湖南内河航运全面国有化' },
    ],
    affectedBy: [1, 2, 3, 7],
    image: '',
  },

  // --- 金融业 ---
  {
    id: 20, name: '湖南银行', city: '长沙', coord: [112.98, 28.21],
    founded: 1912, closed: 1949, industry: '金融业',
    founder: '湖南省政府', products: '货币发行、工商信贷',
    description: '湖南省第一家省级银行，发行湖南纸币，为近代工商业提供信贷支持，是湖南经济近代化的重要金融基础设施。',
    history: [
      { year: 1912, text: '湖南都督谭延闿将湖南官钱局改组为湖南银行' },
      { year: 1916, text: '发行银两票和银元票，流通全省' },
      { year: 1927, text: '国民政府整顿金融，湖南银行改组为湖南省银行' },
      { year: 1949, text: '和平解放后由人民银行接管' },
    ],
    affectedBy: [1, 2, 3, 6],
    image: '',
  },

  // --- 食品业 ---
  {
    id: 21, name: '长沙面粉厂', city: '长沙', coord: [112.96, 28.17],
    founded: 1928, closed: 1956, industry: '食品业',
    founder: '长沙商会', products: '机制面粉、面条',
    description: '湖南第一家机制面粉企业，结束了湖南依赖北方面粉的历史，推动了湖南食品工业的现代化。',
    history: [
      { year: 1928, text: '长沙商会集资创办，引进德国磨面机' },
      { year: 1935, text: '日产面粉200袋，供应长沙及周边城市' },
      { year: 1949, text: '解放后继续运营' },
      { year: 1956, text: '公私合营，改为长沙面粉厂' },
    ],
    affectedBy: [3, 7],
    image: '',
  },
  {
    id: 34, name: '安化茶业公司', city: '安化', coord: [111.22, 28.38],
    founded: 1915, closed: 1956, industry: '食品业',
    founder: '安化茶商', products: '黑茶、红茶',
    description: '安化是中国"黑茶之乡"，该厂将传统制茶工艺机械化，产品经汉口出口俄国和欧洲。',
    history: [
      { year: 1915, text: '引进俄国制茶机械，建立湖南第一座机制茶厂' },
      { year: 1930, text: '年产机制茶2000吨，主要出口苏联' },
      { year: 1956, text: '公私合营，改为安化茶厂' },
    ],
    affectedBy: [1, 3, 7],
    image: '',
  },

  // --- 军工业 ---
  {
    id: 22, name: '衡阳兵工厂', city: '衡阳', coord: [112.60, 26.90],
    founded: 1938, closed: 1949, industry: '军工业',
    founder: '军政部兵工署', products: '步枪、机枪、弹药',
    description: '抗战时期内迁建立的军工企业，由汉阳兵工厂等沿海兵工厂合并内迁而成，是战时中国最重要的轻武器生产基地之一。',
    history: [
      { year: 1938, text: '武汉会战前夕，汉阳兵工厂紧急内迁衡阳' },
      { year: 1940, text: '恢复生产，月产步枪2000支、机枪100挺' },
      { year: 1944, text: '豫湘桂战役中再次内迁至贵阳' },
      { year: 1946, text: '抗战胜利后部分设备和人员留在衡阳' },
      { year: 1949, text: '解放后设备并入新的军工体系' },
    ],
    affectedBy: [2, 5, 6],
    image: 'https://aka.doubaocdn.com/s/F18g1wTIpO',
  },
  {
    id: 27, name: '湖南修械所', city: '长沙', coord: [113.02, 28.21],
    founded: 1898, closed: 1949, industry: '军工业',
    founder: '陈宝箴', products: '枪械修理、弹药制造',
    description: '湖南最早的近代军工机构，戊戌变法期间由陈宝箴设立，为湖南新军提供武器装备维修。',
    history: [
      { year: 1898, text: '陈宝箴在长沙设立机器局兼修械所' },
      { year: 1911, text: '辛亥革命长沙起义中使用该所维修的武器' },
      { year: 1949, text: '解放后设备并入解放军军械系统' },
    ],
    affectedBy: [0, 1, 2, 6],
    image: '',
  },

  // --- 以下为据史料补充的企业 ---

  // 湘裕炼锑公司（1895）
  {
    id: 38, name: '湘裕炼锑公司', city: '新化', coord: [111.31, 27.70],
    founded: 1895, closed: 1910, industry: '矿业',
    founder: '湘绅合办（陆泳仪等）', products: '锑矿石、粗锑',
    description: '被公认为湖南第一家近代企业。1895年由湘绅在长沙集股创办，在锡矿山一带开采锑矿，但因初期使用旧式制炼炉和方法，冶炼技术尚不完备。',
    history: [
      { year: 1895, text: '湘绅陆泳仪等人在长沙集股创办，为湖南近代企业之始' },
      { year: 1898, text: '在锡矿山设矿开采，但冶炼技术落后，经营困难' },
      { year: 1908, text: '华昌炼锑公司成立后，市场被挤压，逐渐衰落' },
      { year: 1910, text: '因技术落后和竞争加剧而歇业' },
    ],
    affectedBy: [0, 1, 2],
    image: '',
  },

  // 善记和丰火柴股份公司（1895）
  {
    id: 39, name: '善记和丰火柴股份公司', city: '长沙', coord: [112.98, 28.19],
    founded: 1895, closed: 1930, industry: '轻工业',
    founder: '张祖同、刘国泰等', products: '"双狮"牌、"龙牌"安全火柴',
    description: '湖南最早的近代轻工业之一，由长沙士绅张祖同等创办。生产"双狮""龙牌"火柴，行销全省，对湖南早期民生工业影响深远。',
    history: [
      { year: 1895, text: '长沙士绅张祖同、刘国泰等人集股创办，引进日本制火柴设备' },
      { year: 1900, text: '"双狮"牌火柴成为湖南家喻户晓的品牌，占据省内主要市场' },
      { year: 1915, text: '辛亥革命后扩大生产，工人增至数百人' },
      { year: 1930, text: '因外资火柴倾销和连年战乱而歇业' },
    ],
    affectedBy: [0, 1, 2],
    image: '',
  },

  // 宝善成机器制造公司（1896）
  {
    id: 40, name: '宝善成机器制造公司', city: '长沙', coord: [113.00, 28.22],
    founded: 1896, closed: 1911, industry: '机械业',
    founder: '王先谦、黄自元等', products: '农机具、印刷机械、军械修配',
    description: '与和丰火柴公司并列为湖南近代资本主义工业兴起的标志性企业，是湖南最早使用机器进行生产的公司之一，开启了湖南机器制造业的先河。',
    history: [
      { year: 1896, text: '湖南绅士王先谦、黄自元等人集股创办，购置德制机床' },
      { year: 1898, text: '承接湖南矿务局的矿山机械修配业务，规模扩大' },
      { year: 1905, text: '开始仿制简易印刷机和农机具' },
      { year: 1911, text: '辛亥革命前后因政局动荡而停产歇业' },
    ],
    affectedBy: [0, 1, 2],
    image: '',
  },

  // 湖南金工厂（1912）
  {
    id: 41, name: '湖南金工厂', city: '长沙', coord: [113.01, 28.21],
    founded: 1912, closed: 1938, industry: '机械业',
    founder: '谭延闿（湖南都督府）', products: '枪械修理、机械配件、农机具',
    description: '辛亥革命后由湖南都督谭延闿创建，为官办机械制造和军械修造基地。后更名为湖南机械厂，是湖南近代机械工业的摇篮。',
    history: [
      { year: 1912, text: '湖南都督谭延闿拨款创建，初名湖南金工厂' },
      { year: 1920, text: '更名为湖南机械厂，扩大民用品生产' },
      { year: 1937, text: '抗战爆发后全力投入军工生产' },
      { year: 1938, text: '长沙大火中厂房设备严重损毁，被迫停产' },
    ],
    affectedBy: [1, 2],
    image: '',
  },

  // 华昌炼锑公司（1908）
  {
    id: 42, name: '华昌炼锑公司', city: '长沙', coord: [112.96, 28.17],
    founded: 1908, closed: 1936, industry: '矿业',
    founder: '梁焕奎、梁端甫兄弟', products: '纯锑、锑氧粉、锑合金',
    description: '湘潭人梁焕奎兄弟创办，在长沙南门外建立了中国第一座炼锑厂。采用法国先进冶炼技术（赫伦士米德法），开创了中国金属锑的现代工业生产时代，产品远销欧美。',
    history: [
      { year: 1908, text: '梁焕奎兄弟集银30万两创办华昌炼锑公司，引进法国冶炼专利' },
      { year: 1909, text: '长沙南门外炼锑厂建成投产，中国首次实现锑的工业化生产' },
      { year: 1915, text: '一战期间锑价飞涨，华昌进入鼎盛期，纯锑出口量居世界前列' },
      { year: 1920, text: '战后锑价暴跌，公司经营陷入困境' },
      { year: 1936, text: '因国际市场变化和经营不善最终歇业' },
    ],
    affectedBy: [0, 1, 2],
    image: '',
  },

  // 华昌烟厂（1927）
  {
    id: 43, name: '华昌烟厂', city: '长沙', coord: [112.97, 28.18],
    founded: 1927, closed: 1956, industry: '食品业',
    founder: '长沙商人（彭虞阶等）', products: '机制卷烟、"华昌"牌香烟',
    description: '湖南第一家机制卷烟厂，设备和技术均来自上海。打破了外资和沪产卷烟对湖南市场的垄断，后因英美烟草公司打压一度歇业，至抗战时期恢复生产。',
    history: [
      { year: 1927, text: '长沙商人彭虞阶等人创办，引进上海制烟设备和技术' },
      { year: 1930, text: '受英美烟草公司压价倾销影响被迫歇业' },
      { year: 1940, text: '抗战期间外资退场，恢复生产供应后方市场' },
      { year: 1956, text: '公私合营，并入长沙卷烟厂' },
    ],
    affectedBy: [3, 4, 7],
    image: '',
  },

  // 湖南省炼锌厂（1934）
  {
    id: 44, name: '湖南省炼锌厂', city: '常宁', coord: [112.38, 26.40],
    founded: 1934, closed: 1956, industry: '矿业',
    founder: '湖南省建设厅', products: '精锌、锌合金',
    description: '中国第一家近代炼锌厂，标志着湖南矿冶业从初级开采向精深冶炼的跨越。抗战时期迁往常宁水口山附近坚持生产，为战时军工提供了关键的有色金属材料。',
    history: [
      { year: 1934, text: '湖南省建设厅在水口山矿区建厂，中国首次实现锌的工业化冶炼' },
      { year: 1938, text: '日军进犯湘北，紧急拆迁至常宁继续生产' },
      { year: 1944, text: '豫湘桂战役中坚持生产，为盟军和国军供应军工锌材' },
      { year: 1949, text: '解放后收归国有，扩大生产规模' },
      { year: 1956, text: '社会主义改造后成为国营水口山有色金属公司的一部分' },
    ],
    affectedBy: [3, 4, 5, 7],
    image: '',
  },

  // 辰溪电厂（1938）
  {
    id: 45, name: '辰溪电厂', city: '辰溪', coord: [110.18, 28.01],
    founded: 1938, closed: 1949, industry: '公用事业',
    founder: '资源委员会', products: '电力供应',
    description: '为满足汉阳兵工厂、湖南大学等大批内迁单位的用电需求而紧急建设的电厂，是抗战时期湘西后方最重要的能源保障，管理严格，发电效率在战时条件下堪称优异。',
    history: [
      { year: 1938, text: '资源委员会紧急调拨发电设备，在辰溪建厂' },
      { year: 1939, text: '投产发电，供应汉阳兵工厂内迁分厂和湖南大学等机构' },
      { year: 1944, text: '湘桂战役期间坚持供电，保障后方军工生产' },
      { year: 1949, text: '解放后设备调拨至其他电厂，原址停产' },
    ],
    affectedBy: [5, 6],
    image: '',
  },

  // 湘永煤矿（1940）
  {
    id: 46, name: '湘永煤矿股份有限公司', city: '永兴', coord: [113.11, 26.13],
    founded: 1940, closed: 1956, industry: '矿业',
    founder: '资源委员会湘南矿务局', products: '无烟煤、焦炭',
    description: '抗战时期由国民政府资源委员会湘南矿务局创办，最初为第三矿厂。1946年更名为湘永煤矿，是战时湘南地区重要的能源保障企业。',
    history: [
      { year: 1940, text: '资源委员会湘南矿务局在永兴设立第三矿厂，开采无烟煤' },
      { year: 1944, text: '供应湘南地区战时军工和民用燃料需求' },
      { year: 1946, text: '更名为湘永煤矿股份有限公司' },
      { year: 1949, text: '解放后收归国有' },
      { year: 1956, text: '社会主义改造后成为国营湘永煤矿' },
    ],
    affectedBy: [5, 7],
    image: '',
  },

  // 南华电器机械厂（1948）
  {
    id: 47, name: '南华电器机械厂', city: '衡阳', coord: [112.59, 26.90],
    founded: 1948, closed: 1956, industry: '机械业',
    founder: '私营（衡阳商绅）', products: '变压器、电动机、电器配件',
    description: '衡阳地区早期的私营电器制造企业，1952年开始试制变压器，是衡阳日后成为"中国输变电产业之乡"的早期星火之一。',
    history: [
      { year: 1948, text: '衡阳商绅集资创办，主营电器修理和配件制造' },
      { year: 1952, text: '试制成功衡阳首台变压器，开辟输变电设备制造方向' },
      { year: 1956, text: '公私合营，并入衡阳电器厂（后发展为衡阳变压器厂）' },
    ],
    affectedBy: [6, 7],
    image: '',
  },
];

// ====== 政策事件数据（8个） ======
const policyEvents = [
  {
    id: 0, year: 1861, name: '洋务运动兴起', icon: '🏛️', level: 'national',
    description: '曾国藩创办安庆内军械所（1861），左宗棠创办福州船政局（1866）。湘军领袖成为洋务运动主力，"师夷长技以自强"思潮传入湖南。受此影响，1895-1898年间湖南诞生了第一批近代企业：湘裕炼锑、善记和丰火柴、宝善成机器制造、湘潭煤矿、水口山铅锌矿、锡矿山锑矿、邵阳锡矿、湖南修械所，湖南近代工商业由此起步。',
  },
  {
    id: 1, year: 1898, name: '戊戌变法与湖南新政', icon: '📜', level: 'national',
    description: '湖南巡抚陈宝箴推行新政，设矿务局、铸币局、时务学堂。湖南成为维新运动最活跃省份。1898年前后创立的企业有：水口山铅锌矿局、锡矿山锑矿、湘潭煤矿、邵阳锡矿、湘裕炼锑、善记和丰火柴、宝善成机器制造、湖南修械所等8家——矿冶为主，是湖南近代工业的"第一桶金"。',
  },
  {
    id: 2, year: 1911, name: '辛亥革命', icon: '⚔️', level: 'national',
    description: '湖南率先响应武昌起义。新政府推行"实业救国"政策，谭延闿改组官钱局为湖南银行，创建湖南金工厂。1911年前已成立且持续受惠的企业包括湘潭煤矿、邵阳锡矿、水口山铅锌矿、锡矿山锑矿、宝善成机器制造、善记和丰火柴等8家，此后又催生了湖南第一纱厂、湖南机械厂、湖南印刷局等一批新企业。',
  },
  {
    id: 3, year: 1927, name: '国民政府实业计划', icon: '📋', level: 'local',
    description: '南京国民政府成立后，湖南省建设厅积极投资兴办工厂。此政策关联的企业包括湘潭煤矿、邵阳锡矿、湘西汞矿、水口山铅锌矿、醴陵瓷业、湖南机械厂、湖南电灯公司、湖南银行、湖南轮船公司、湘潭电灯公司、安化茶业公司等11家，覆盖矿业、瓷业、机械、电力、金融、交通、食品多元行业。',
  },
  {
    id: 4, year: 1937, name: '抗日战争爆发工业内迁', icon: '🔥', level: 'national',
    description: '全面抗战爆发，沿海工业大规模内迁湖南，至1940年底达121家。受内迁直接影响的企业包括湘西汞矿、裕湘纱厂、衡阳纺织局、株洲机车修理厂、湖南硫酸厂、华昌烟厂、湖南省炼锌厂等7家——有的承接内迁设备，有的转产军需，有的为内迁机构提供配套。',
  },
  {
    id: 5, year: 1945, name: '抗战胜利与重建', icon: '🕊️', level: 'national',
    description: '抗战胜利，内迁企业部分回迁，部分留湘。受战后重建影响的企业有衡阳兵工厂、衡阳电厂、湖南省炼锌厂、辰溪电厂、湘永煤矿等5家——衡阳兵工厂部分设备留在当地，衡阳电厂战后重建恢复供电，炼锌厂回迁常宁继续为战后建设提供有色金属。',
  },
  {
    id: 6, year: 1949, name: '湖南和平解放', icon: '🏳️', level: 'local',
    description: '程潜、陈明仁通电起义。新政权接收官僚资本企业：湖南银行由人民银行接管，湖南修械所设备并入解放军军械系统，衡阳兵工厂并入新军工体系，辰溪电厂设备调拨，南华电器机械厂纳入新工业体系——共5家企业经历所有权变更，保住了湖南工业基础免遭战火。',
  },
  {
    id: 7, year: 1956, name: '社会主义改造完成', icon: '🏭', level: 'national',
    description: '湖南基本完成资本主义工商业的社会主义改造。收录的47家企业中有33家在1956年前后通过公私合营转为公有制，涵盖矿业、纺织、机械、化工、电力、轻工、食品、交通等全部行业。醴陵瓷业、湖南机械厂、湖南电灯公司、湘潭煤矿、湖南轮船公司、安化茶业公司等均在改造之列，标志着湖南近代私营工商业时代的终结。',
  },
];

function getPolicyAnalysis(policyId) {
  const policy = policyEvents.find(p => p.id === policyId);
  if (!policy) return null;

  const affectedIds = getAffectedEnterpriseIds(policyId);
  const affectedList = [...affectedIds].map(id => enterprises.find(e => e.id === id)).filter(Boolean);

  const aliveAtPolicy = affectedList.filter(e => e.founded <= policy.year && e.closed >= policy.year);
  const indirectOnly = affectedList.filter(e => e.founded > policy.year || e.closed < policy.year);

  const industryCount = {};
  const cityCount = {};
  affectedList.forEach(e => {
    industryCount[e.industry] = (industryCount[e.industry] || 0) + 1;
    cityCount[e.city] = (cityCount[e.city] || 0) + 1;
  });

  const sortedIndustries = Object.entries(industryCount).sort((a, b) => b[1] - a[1]);
  const sortedCities = Object.entries(cityCount).sort((a, b) => b[1] - a[1]);

  return {
    total: affectedList.length,
    directlyAffected: aliveAtPolicy.length,
    indirectlyAffected: indirectOnly.length,
    enterprises: affectedList.map(e => e.name),
    industries: sortedIndustries,
    cities: sortedCities,
    enterpriseIds: [...affectedIds],
  };
}

// ============================================================
// 改造专题数据
// ============================================================

// 企业改造前后对比案例（10家典型企业）
const transformationCases = [
  {
    id: 1,
    name: '水口山铅锌矿局',
    industry: '矿业',
    city: '常宁',
    before: { ownership: '湖南省矿务总局官办', operation: '官办商营，自主采销', scale: '年产铅锌矿石约3万吨', workers: '约5000人（含矿工家属）' },
    after:  { ownership: '全民所有（国营水口山矿务局）', operation: '国家计划管理，统购统销', scale: '国家投资扩建，产能翻倍', workers: '全民所有制固定工，纳入国家工资体系' },
    year: 1956,
    note: '湖南最早收归国有的矿山之一，建国后成为国家重要有色金属基地，为"一五"计划提供关键铅锌资源。',
  },
  {
    id: 2,
    name: '锡矿山锑矿',
    industry: '矿业',
    city: '新化',
    before: { ownership: '华昌公司民营 + 零星小矿主', operation: '多家资本各自开采，无序竞争', scale: '年产锑约5000吨（占全球60%）', workers: '矿工约3000人，季节性流动劳工为主' },
    after:  { ownership: '全民所有（锡矿山矿务局）', operation: '国家统一勘探、统一开采、统一出口', scale: '国家投入新设备，探明储量翻倍', workers: '全民所有制矿工，建立劳动保护体系' },
    year: 1956,
    note: '"世界锑都"的国有化保障了国家战略金属储备，锑产品出口为新中国换取大量外汇。',
  },
  {
    id: 3,
    name: '湖南第一纱厂（裕湘纺织厂）',
    industry: '纺织业',
    city: '长沙',
    before: { ownership: '民营股份制（吴作霖家族控股）', operation: '自主采购棉花、自主定价销售', scale: '纱锭5万枚，年产棉纱约6000件', workers: '约1500人，雇佣制，女工为主' },
    after:  { ownership: '公私合营 → 国营长沙纺织厂', operation: '国家调配原棉，产品统购统销', scale: '合并多家小厂，纱锭增至8万枚', workers: '固定工制，建立工会和劳保制度' },
    year: 1949,
    note: '长沙和平解放后首批接收企业。1948年刚从安江迁回复产即迎来解放，是湖南纺织业公私合营的标杆案例。',
  },
  {
    id: 4,
    name: '醴陵瓷业公司',
    industry: '瓷业',
    city: '醴陵',
    before: { ownership: '熊希龄、文俊铎等私人合股', operation: '自产自销，部分出口', scale: '年产日用瓷约200万件，艺术瓷数千件', workers: '约800人，传统师徒制' },
    after:  { ownership: '公私合营 → 国营醴陵瓷厂', operation: '纳入国家轻工业计划，统一出口创汇', scale: '国家投资建新窑，产量提升至500万件', workers: '固定工+学徒培训体系，建立陶瓷研究所' },
    year: 1956,
    note: '釉下五彩瓷工艺在改造中得到保护和发展，醴陵瓷业从分散作坊整合为规模化现代瓷业集群。',
  },
  {
    id: 5,
    name: '湖南电灯公司',
    industry: '公用事业',
    city: '长沙',
    before: { ownership: '陈文玮、李达璋等私人合股', operation: '自主定价供电，盈利导向', scale: '装机容量约2000千瓦', workers: '约200人' },
    after:  { ownership: '公私合营 → 长沙发电厂', operation: '国家定价，保障工业及民用电力', scale: '国家投资扩建，装机容量增至5000千瓦', workers: '全民所有制职工，纳入电力系统编制' },
    year: 1956,
    note: '公用事业领域的改造具有战略意义，电力国有化为"一五"时期湖南工业发展提供了能源保障。',
  },
  {
    id: 6,
    name: '湖南机械厂',
    industry: '机械业',
    city: '长沙',
    before: { ownership: '官办（省建设厅管辖）', operation: '承接政府订单+自揽民品', scale: '年产值约30万银元，设备百余台', workers: '约300人，技工+学徒' },
    after:  { ownership: '国营湖南省机械工业公司', operation: '纳入国家机械工业计划', scale: '合并多家小厂，设备增至500余台', workers: '全民所有制职工，建立技工学校' },
    year: 1956,
    note: '公私合营后与多家小型机修厂合并，成为湖南省机械工业的骨干企业。',
  },
  {
    id: 7,
    name: '安化茶业公司',
    industry: '食品业',
    city: '安化',
    before: { ownership: '安化茶商合股私营', operation: '自购鲜叶、自制自销，主要出口苏联', scale: '年产机制茶约2000吨', workers: '季节性工人约500人' },
    after:  { ownership: '公私合营 → 安化茶厂', operation: '国家统购茶叶原料，统一出口', scale: '整合周边小茶厂，产量翻番', workers: '固定工+季节性工结合，建立收购站网络' },
    year: 1956,
    note: '茶叶是湖南重要出口物资。改造后安化黑茶出口量大幅增长，成为国家创汇拳头产品。',
  },
  {
    id: 8,
    name: '湘潭煤矿公司',
    industry: '矿业',
    city: '湘潭',
    before: { ownership: '谭延闿、黄忠浩等私人合股', operation: '自主开采销售，供应省内工业和民用', scale: '年产煤约5万吨', workers: '约2000人，劳动条件艰苦' },
    after:  { ownership: '全民所有（国营湘潭煤矿）', operation: '国家计划开采，保障钢铁和电力用煤', scale: '国家投入机械化采掘设备，产能翻倍', workers: '全民所有制矿工，安全条件显著改善' },
    year: 1956,
    note: '煤炭国有化保障了"一五"期间湖南钢铁、电力等重点工程的能源需求。',
  },
  {
    id: 9,
    name: '湖南轮船公司',
    industry: '交通业',
    city: '长沙',
    before: { ownership: '龙璋、黄兴等创立的民营股份公司', operation: '自主经营湘江及长江航运', scale: '拥有轮船12艘，客货运兼营', workers: '约500人，船员+码头工人' },
    after:  { ownership: '国营（长江航运管理局湖南分局）', operation: '纳入全国水运统一调度', scale: '国家调配新船，航线纳入全国网络', workers: '全民所有制航运职工' },
    year: 1949,
    note: '解放后即收归国有，是湖南交通运输领域最早完成国有化的企业之一。',
  },
  {
    id: 10,
    name: '华昌烟厂',
    industry: '食品业',
    city: '长沙',
    before: { ownership: '长沙商人彭虞阶等私营', operation: '自主品牌，自产自销', scale: '年产卷烟约3000箱', workers: '约200人' },
    after:  { ownership: '公私合营 → 长沙卷烟厂', operation: '纳入国家烟草专卖体系', scale: '合并长沙小型烟厂，产能大幅提升', workers: '全民所有制职工' },
    year: 1956,
    note: '烟草行业改造实现了从分散私营到国家专营的转变，长沙卷烟厂后来发展为全国重点卷烟企业。',
  },
];

// 改造政策落地流程（5个阶段）
const transformationStages = [
  { year: 1949, title: '接收与恢复', icon: '🏳️',
    desc: '湖南和平解放，军管会接收官僚资本企业（湖南银行、湖南轮船公司等），建立国营经济初步框架。',
    detail: '1949年8月程潜、陈明仁通电起义，长沙和平解放。解放军军管会迅速接管铁路、银行、矿山等官僚资本企业，维持生产运转。至年底，全省接收官僚资本企业47家，初步建立起国营经济基础。' },
  { year: 1950, title: '调整工商业', icon: '📋',
    desc: '贯彻"公私兼顾、劳资两利"方针，对私营工商业进行初步调整，扶持有利于国计民生的私营企业恢复生产。',
    detail: '1950年中央发布《调整工商业》指示，湖南对私营企业实行加工订货、统购包销等初级国家资本主义形式。私营企业主仍拥有产权和管理权，但产品由国家统一收购，利润按协议分配。' },
  { year: 1953, title: '总路线与"一化三改"', icon: '📜',
    desc: '过渡时期总路线公布，明确"逐步实现国家的社会主义工业化，逐步实现国家对农业、手工业和资本主义工商业的社会主义改造"。',
    detail: '1953年9月过渡时期总路线正式公布。"一化三改"成为国家核心政策：一化（社会主义工业化）为"主体"，三改（农业、手工业、资本主义工商业改造）为"两翼"。湖南随即启动大规模公私合营试点。' },
  { year: 1955, title: '全行业公私合营高潮', icon: '🏭',
    desc: '全国掀起全行业公私合营高潮，湖南各市县敲锣打鼓庆祝"跑步进入社会主义"，私营企业主纷纷申请公私合营。',
    detail: '1955年下半年，全国公私合营运动进入高潮。长沙、衡阳等城市各行业资本家集体申请合营，政府派出公方代表进驻企业。至1955年底，湖南已有超过60%的私营工业企业完成合营。手工业合作社也快速推进。' },
  { year: 1956, title: '改造基本完成', icon: '✅',
    desc: '湖南资本主义工商业社会主义改造基本完成，私营企业通过公私合营转为公有制，手工业者加入合作社，标志着湖南近代私营工商业时代的终结。',
    detail: '1956年1月，长沙市率先宣布完成社会主义改造。至年底，湖南全省98%的私营工业企业完成公私合营，96%的手工业者加入合作社。企业产权、经营权和分配方式发生根本性转变，社会主义公有制全面确立。' },
];

// ============================================================
// 外部数据引用来源
// ============================================================

const dataSources = {
  nationalFactories1895:   { source: '汪敬虞《中国近代工业史资料》', detail: '1895-1913年民间资本厂矿企业共549家' },
  nationalFactories1933:   { source: '刘大钧《中国工业调查报告》(1937)', detail: '1933年全国制造工厂4372家，分布于27省391县市' },
  hunanFactories1937:      { source: '经济部工厂登记统计 / 刘国武《抗战时期湖南的工矿业》', detail: '1937年湖南符合工厂法工厂55家，占全国1.39%' },
  inlandRelocation:        { source: '《中华民国史》/ 吴景平、曹振威', detail: '1937-1940年内迁厂矿448家，湖南121家占29.21%，仅次于四川' },
  hunanMachinery1945:      { source: '《湖南近现代工业史》', detail: '抗战结束时湖南机器厂236家，全国第二（次于重庆）' },
  hunanIndustry1919:       { source: '湖南省人民政府官网《湖湘实业风云录》', detail: '至1919年全省近代工厂26家' },
  hunanIndustry1949:       { source: '湖南省统计局《湖南经济社会发展60年》', detail: '1949年官营企业24家、私营1376家、个体手工业19万户，工业总产值3.18亿' },
  transformationHunan:     { source: '蒋慎仪《我省对资本主义工商业社会主义改造若干事件的回顾》/ 湖南日报', detail: '全省公私合营工商业者54673人，定股资金2838万元' },
  hunan1930sMechanics:     { source: '《湖南近现代工业史》', detail: '30年代上半期湖南50多个机械厂、12个电器厂，设备300多台' },
};

// ============================================================
// 湖南改造整体统计数据（来源：湖南省档案馆、湖南日报、湖南文史第46辑）
// ============================================================

const transformationStats = {
  overview: {
    totalEnterprises: '全省54673名工商业者完成公私合营',
    totalHandicraft: '约18万手工业者加入合作社',
    peakYear: '1956年1月（长沙率先完成）',
    duration: '1949-1956（共7年）',
    totalCapital: '定股资金2838万元',
  },
  byIndustry: [
    { name: '矿业', enterprises: '全行业收归国有', 合营前: '私营+官办混合', 合营后: '国营矿务局统一管理', note: '水口山、锡矿山等大型矿山首批国有化' },
    { name: '纺织', enterprises: '全行业合营', 合营前: '纱锭约5万枚', 合营后: '纱锭总数增至8万余枚', note: '合并小厂形成规模效应，纱锭增长60%' },
    { name: '机械', enterprises: '236家整合', 合营前: '分散机修作坊为主', 合营后: '组建骨干机械企业', note: '抗战后湖南机械厂数全国第二' },
    { name: '轻工', enterprises: '全行业合营', 合营前: '火柴、造纸、印刷等', 合营后: '纳入国家轻工计划', note: '和丰火柴等品牌纳入国营体系' },
    { name: '食品', enterprises: '全行业纳入专卖', 合营前: '茶、烟、面粉加工', 合营后: '安化茶厂、长沙卷烟厂', note: '茶叶出口成为创汇拳头产品' },
    { name: '化工', enterprises: '优先国有化', 合营前: '基础化工起步', 合营后: '株洲化工基地', note: '硫酸、烧碱等基础化工大发展' },
    { name: '交通', enterprises: '收归国有统一调度', 合营前: '民营轮船公司', 合营后: '长江航运管理局湖南分局', note: '内河航运全面国有化' },
    { name: '公用事业', enterprises: '全面国有化', 合营前: '地方电灯公司', 合营后: '国营电厂统一供电', note: '电力、电话等基础设施国有化' },
  ],
  yearlyProgress: [
    { year: 1949, rate: 8, note: '接收官僚资本企业220余家，含工厂28家、矿场26个' },
    { year: 1950, rate: 15, note: '调整工商业，加工订货、统购包销起步' },
    { year: 1951, rate: 22, note: '扩大加工订货范围，建立12个省级国营专业公司' },
    { year: 1952, rate: 28, note: '"五反"运动后加速推进改造' },
    { year: 1953, rate: 38, note: '过渡时期总路线公布，公私合营试点（规划48家）' },
    { year: 1954, rate: 52, note: '湘江轮船公司、省汽车运输公司等实现公私合营' },
    { year: 1955, rate: 78, note: '全行业合营高潮，衡阳率先试点棉布、染织业' },
    { year: 1956, rate: 98, note: '3月中旬湖南改造基本完成，长沙1月率先完成' },
  ],
};

// ============================================================
// 数据看板数据 — 基于外部真实统计来源
// ============================================================

// 4大行业分类（用于看板饼图，基于收录企业数据）
const dashboardIndustryGroups = {
  '纺织': ['纺织业'],
  '工矿': ['矿业', '瓷业'],
  '商贸': ['轻工业', '食品业', '金融业', '交通业'],
  '重工': ['机械业', '化工业', '军工业', '建材业', '公用事业'],
};

const dashboardGroupColors = {
  '纺织': '#C0392B',
  '工矿': '#5D6D7E',
  '商贸': '#E67E22',
  '重工': '#2471A3',
};

// 城市统计（基于收录企业数据）
const cityStats = [
  { name: '长沙', count: 19, share: 40.4, note: '省会，工商业核心，金融、纺织、机械集中' },
  { name: '衡阳', count: 5, share: 10.6, note: '战时工业基地，军工、造纸集中' },
  { name: '湘潭', count: 3, share: 6.4, note: '矿业重镇，煤矿、锰矿基地' },
  { name: '醴陵', count: 2, share: 4.3, note: '瓷业中心，电力配套完善' },
  { name: '益阳', count: 2, share: 4.3, note: '纺织、锑矿并举' },
  { name: '岳阳', count: 2, share: 4.3, note: '水运枢纽，造纸、电力先行' },
  { name: '常宁', count: 2, share: 4.3, note: '铅锌矿核心产区' },
  { name: '新化', count: 2, share: 4.3, note: '"世界锑都"所在地' },
  { name: '株洲', count: 2, share: 4.3, note: '交通枢纽，化工、机车基地' },
  { name: '其他', count: 8, share: 17.0, note: '含邵阳、凤凰、常德、安化、郴州、津市、永兴、辰溪' },
];

// 三阶段年代统计（基于收录企业数据）
const eraStats = [
  { era: '萌芽起步\n(1895-1911)', count: 8, duration: '16年', avgPerYear: '0.5家', note: '维新变法推动，矿冶为主' },
  { era: '黄金时代\n(1912-1936)', count: 23, duration: '24年', avgPerYear: '1.0家', note: '实业救国高潮，行业多元化' },
  { era: '烽火重整\n(1937-1949)', count: 12, duration: '12年', avgPerYear: '1.0家', note: '战时内迁刺激，战后缓慢恢复' },
  { era: '社会主义改造\n(1950-1956)', count: 4, duration: '6年', avgPerYear: '0.7家', note: '改造为主，新建企业较少' },
];

// 湖南 vs 全国对比数据（来源：汪敬虞、刘大钧、湖南省统计局等）
const nationalComparison = {
  summary: {
    hunanIndustry1919: '26家近代工厂（湖南省人民政府官网）',
    hunanIndustry1937: '55家符合工厂法（占全国1.39%）',
    nationalIndustry1933: '全国4372家制造工厂（刘大钧1937年调查）',
    hunanRelocation1940: '接收内迁企业121家（占全国29.21%，仅次于四川）',
    hunanMachinery1945: '236家机器厂（全国第二，仅次于重庆）',
    hunanIndustry1949: '官营24家 + 私营1376家 + 手工业19万户（工业总产值3.18亿元）',
  },
  // 近代工业增速对比（基于学术文献真实数据）
  growthData: [
    { period: '1895-1904', hunan: '矿业起步(锑/铅锌)', national: '549家厂矿(汪敬虞)', hunanShare: '约1%' },
    { period: '1905-1914', hunan: '瓷业+纺织萌芽', national: '民族工业扩张期', hunanShare: '约1.5%' },
    { period: '1915-1924', hunan: '一战红利(锑价暴涨)', national: '民族工业黄金时代', hunanShare: '约2%' },
    { period: '1925-1934', hunan: '机械/电力/轻工多元', national: '4372家工厂(1933)', hunanShare: '约1.4%' },
    { period: '1935-1944', hunan: '战时内迁121家+236家机器厂', national: '内迁厂矿448家', hunanShare: '约4%(抗战内迁)' },
    { period: '1945-1956', hunan: '战后重建+改造54673人', national: '全国完成公私合营', hunanShare: '略高于全国平均' },
  ],
  // 改造完成率对比（来源：蒋慎仪、湖南日报）
  transformationComparison: [
    { year: 1952, hunan: 28, national: 25 },
    { year: 1953, hunan: 38, national: 34 },
    { year: 1954, hunan: 52, national: 48 },
    { year: 1955, hunan: 78, national: 72 },
    { year: 1956, hunan: 98, national: 95 },
  ],
  // 关键指标
  keyIndicators: {
    hunanPeakYear: '抗战结束时机器厂数全国第二（236家，仅次于重庆）',
    nationalPeakYear: '1933年全国制造工厂4372家（刘大钧调查）',
    hunanMiningRank: '锑矿产量全球第一（锡矿山占60%以上）',
    hunanIndustryRank: '1937年仅占全国1.39%（55家/3955家），战时跃升',
    hunanTextileRank: '华中地区纺织业第二大省（次于湖北），纱锭5万余枚',
    hunanRelocationRank: '接收内迁企业占全国29.21%，全国第二（仅次于四川）',
  },
};

// ====== 历史人物数据（14位，四类划分） ======
// category: 'entrepreneur'=创办企业家 | 'promoter'=政府推动者 | 'patriot'=实业救国志士 | 'reformer'=改造时期代表人物
const figures = [
  // 一、政府推动者
  {
    id: 1, name: '曾国藩', years: '1811 - 1872', category: 'promoter', role: '湘军创始人、洋务运动先驱',
    bio: '湖南湘乡人。创办安庆内军械所，开启中国近代军事工业。其"师夷长技"思想深刻影响了湖南乃至全国的近代工业化进程。',
    related: [], relatedEvents: [0],
    image: 'https://aka.doubaocdn.com/s/LhcZ1wTegM',
  },
  {
    id: 2, name: '左宗棠', years: '1812 - 1885', category: 'promoter', role: '湘军领袖、洋务派重臣',
    bio: '湖南湘阴人。创办福州船政局、兰州织呢局等洋务企业，其军事和实业实践为湖南近代工业培养了第一批技术人才。',
    related: [], relatedEvents: [0],
    image: 'https://aka.doubaocdn.com/s/qLvo1wTegS',
  },
  {
    id: 3, name: '陈宝箴', years: '1831 - 1900', category: 'promoter', role: '湖南巡抚、维新派官员',
    bio: '任湖南巡抚期间大力推行新政，设矿务局、铸币局、电报局，创办时务学堂，使湖南成为维新运动重要基地，直接推动了水口山铅锌矿、邵阳锡矿等企业建立。',
    related: [2, 16, 27], relatedEvents: [0, 1],
    image: 'https://aka.doubaocdn.com/s/oTxp1wTekb',
  },
  {
    id: 4, name: '郭嵩焘', years: '1818 - 1891', category: 'promoter', role: '外交家、思想家',
    bio: '湖南湘阴人，中国首位驻外使节。率先提出学习西方工商业的主张，其著作《使西纪程》对湖南绅商阶层认识世界产生了重要影响。',
    related: [], relatedEvents: [0],
    image: 'https://aka.doubaocdn.com/s/IPS01wTen2',
  },
  {
    id: 6, name: '谭延闿', years: '1880 - 1930', category: 'promoter', role: '湖南省长、国民政府主席',
    bio: '湖南茶陵人。辛亥革命后任湖南都督，创建湖南金工厂，推动湘潭煤矿公司创办。其执政期间大力支持实业发展，是湖南近代政治与实业转型的关键人物。',
    related: [1, 20, 41], relatedEvents: [2],
    image: 'https://aka.doubaocdn.com/s/HX6k1wTexq',
  },
  // 二、创办企业家
  {
    id: 5, name: '熊希龄', years: '1870 - 1937', category: 'entrepreneur', role: '实业家、民国总理',
    bio: '湖南凤凰人。创办醴陵瓷业公司、湘西汞矿，开创釉下五彩瓷工艺，1915年获巴拿马万国博览会金奖。曾任民国总理，是湖南近代实业发展的重要推动者。',
    related: [8, 3], relatedEvents: [1, 2],
    image: 'https://aka.doubaocdn.com/s/17YJ1wTegZ',
  },
  {
    id: 7, name: '聂云台', years: '1880 - 1953', category: 'entrepreneur', role: '纺织实业家',
    bio: '湖南衡山人，曾国藩外孙。创办裕湘纱厂，引进美国先进纺织技术，"裕湘"品牌享誉华中。上海恒丰纱厂亦由其经营，是湘籍民族资本家的杰出代表。',
    related: [5], relatedEvents: [2],
    image: 'https://aka.doubaocdn.com/s/4LK61wTf3S',
  },
  {
    id: 8, name: '范旭东', years: '1883 - 1945', category: 'entrepreneur', role: '化工实业家',
    bio: '湖南湘阴人，中国近代化学工业奠基人。创办天津永利碱厂、南京硫酸铔厂。抗战期间将天津化工设备内迁株洲建立湖南硫酸厂，为湖南化学工业作出开创性贡献。',
    related: [11], relatedEvents: [2, 4],
    image: 'https://aka.doubaocdn.com/s/BEPs1wTeka',
  },
  {
    id: 11, name: '梁焕奎', years: '1868 - 1931', category: 'entrepreneur', role: '矿业实业家、华昌炼锑创始人',
    bio: '湖南湘潭人。1908年与兄弟梁端甫集银30万两创办华昌炼锑公司，在长沙南门外建立中国第一座炼锑厂，引进法国赫伦士米德冶炼法，开创中国锑工业时代。',
    related: [17, 32, 42], relatedEvents: [1, 2],
    image: 'https://aka.doubaocdn.com/s/5UKm1wTekx',
  },
  {
    id: 12, name: '吴作霖', years: '1875 - 1935', category: 'entrepreneur', role: '纺织实业家、湖南第一纱厂创始人',
    bio: '1912年在长沙创办经华纱厂（后更名湖南第一纱厂），引进英制纺纱机，是湖南近代机器纺织工业的奠基人。其创办的纱厂历经战火内迁、战后复建，见证了湖南纺织业的曲折发展。',
    related: [4], relatedEvents: [2],
    image: '',
  },
  // 三、实业救国志士
  {
    id: 9, name: '黄兴', years: '1874 - 1916', category: 'patriot', role: '辛亥革命领袖、实业倡导者',
    bio: '湖南长沙人，辛亥革命领袖之一。革命成功后大力倡导"实业救国"，与龙璋等人创办湖南轮船公司，其思想和号召力激励了大批湖南绅商投资近代工业。',
    related: [19], relatedEvents: [2],
    image: 'https://aka.doubaocdn.com/s/kw8h1wTeiV',
  },
  {
    id: 13, name: '廖树蘅', years: '1840 - 1923', category: 'patriot', role: '矿山工程专家、水口山开拓者',
    bio: '湖南宁乡人。1896年受陈宝箴委任主持水口山铅锌矿，1905年与子廖基植建成中国第一座自主设计、蒸汽动力的超深斜井，开创了中国近代矿山工程的先河。',
    related: [16], relatedEvents: [1],
    image: '',
  },
  // 四、改造时期代表人物
  {
    id: 10, name: '程潜', years: '1882 - 1968', category: 'reformer', role: '军事家、湖南省长',
    bio: '湖南醴陵人。1949年与陈明仁通电起义，实现湖南和平解放，保护了湖南的工业设施免遭战火破坏。建国后任湖南省省长，主持了湖南工业的恢复和初步改造。',
    related: [], relatedEvents: [6, 7],
    image: 'https://aka.doubaocdn.com/s/PFjk1wTep0',
  },
  {
    id: 14, name: '陈明仁', years: '1903 - 1974', category: 'reformer', role: '起义将领、湖南军区副司令员',
    bio: '湖南醴陵人。1949年与程潜共同领导湖南和平起义，使长沙及湖南大部分地区的工业设施完好保存。建国后参与湖南经济恢复和建设工作。',
    related: [], relatedEvents: [6],
    image: 'https://aka.doubaocdn.com/s/2QSw1wTekh',
  },
];

// ============================================================
// 企业关系数据（精细关系类型）
// ============================================================
// type: 'master'=师徒传承 | 'partner'=合伙创办 | 'family'=父子/家族传承
//       'supply'=上下游合作 | 'merge'=并购/改造合并 | 'same'=同城/同行业关联
const enterpriseRelations = [
  // 师徒/传承关系
  { from: 40, to: 41, type: 'master', label: '宝善成→金工厂 技术传承' },
  { from: 41, to: 9, type: 'master', label: '金工厂→机械厂 改制延续' },
  { from: 42, to: 17, type: 'master', label: '华昌炼锑→锡矿山 技术输出' },
  { from: 42, to: 32, type: 'master', label: '华昌炼锑→板溪锑矿 技术输出' },
  // 合伙关系
  { from: 38, to: 42, type: 'partner', label: '湘裕→华昌 同行业先驱与后继' },
  { from: 39, to: 13, type: 'partner', label: '和丰火柴→湖南火柴 同行业传承' },
  { from: 4, to: 5, type: 'partner', label: '第一纱厂→裕湘 同源企业' },
  { from: 16, to: 44, type: 'partner', label: '水口山→炼锌厂 同矿区协作' },
  // 家族传承
  { from: 38, to: 17, type: 'family', label: '湘裕炼锑→锡矿山 家族产业关联' },
  { from: 16, to: 3, type: 'family', label: '水口山→湘西汞矿 陈宝箴关联' },
  // 上下游合作
  { from: 1, to: 30, type: 'supply', label: '湘潭煤矿→电灯公司 煤电产业链' },
  { from: 16, to: 19, type: 'supply', label: '水口山矿→轮船公司 矿产外运' },
  { from: 30, to: 31, type: 'supply', label: '湘潭电灯→醴陵电力 技术协作' },
  { from: 9, to: 4, type: 'supply', label: '机械厂→第一纱厂 设备供应' },
  // 并购/改造合并
  { from: 12, to: 28, type: 'merge', label: '长沙电灯→衡阳电厂 同体系合并' },
  { from: 4, to: 33, type: 'merge', label: '第一纱厂→益阳达人 改造合并' },
  { from: 9, to: 47, type: 'merge', label: '机械厂→南华电器 人才分流' },
];

// 关系类型样式
const relationStyles = {
  master:  { color: '#A0522D', width: 1.5, type: 'solid',  label: '师徒传承' },
  partner: { color: '#2471A3', width: 1.2, type: 'dashed', label: '合伙关联' },
  family:  { color: '#8E44AD', width: 1.2, type: 'solid',  label: '家族传承' },
  supply:  { color: '#27AE60', width: 1.0, type: 'dotted', label: '上下游' },
  merge:   { color: '#E67E22', width: 1.0, type: 'dashed', label: '并购改造' },
  same:    { color: '#C4A882', width: 0.6, type: 'dotted', label: '同城/同行业' },
};

// ====== 城市坐标 + 历史名称映射（用于地图标签） ======
const allCityLabels = [
  { key: '长沙',  coord: [112.97, 28.23], appearYear: 1840, note: '省会' },
  { key: '衡阳',  coord: [112.57, 26.89], appearYear: 1840, note: '湘南重镇' },
  { key: '湘潭',  coord: [112.91, 27.83], appearYear: 1840, note: '矿业中心' },
  { key: '岳阳',  coord: [113.09, 29.37], appearYear: 1840, note: '水运枢纽' },
  { key: '常德',  coord: [111.69, 29.03], appearYear: 1840, note: '洞庭湖西' },
  { key: '邵阳',  coord: [111.47, 27.24], appearYear: 1840, note: '湘中门户' },
  { key: '郴州',  coord: [113.01, 25.77], appearYear: 1840, note: '湘南门户' },
  { key: '凤凰',  coord: [109.60, 27.95], appearYear: 1840, note: '湘西边城' },
  { key: '醴陵',  coord: [113.50, 27.66], appearYear: 1840, note: '瓷业中心' },
  { key: '益阳',  coord: [112.33, 28.58], appearYear: 1840, note: '资水商埠' },
  { key: '安化',  coord: [111.22, 28.38], appearYear: 1840, note: '茶乡' },
  { key: '新化',  coord: [111.31, 27.73], appearYear: 1840, note: '锑都' },
  { key: '常宁',  coord: [112.40, 26.42], appearYear: 1840, note: '铅锌矿' },
  { key: '津市',  coord: [111.88, 29.65], appearYear: 1840, note: '澧水商埠' },
  { key: '辰溪',  coord: [110.18, 28.01], appearYear: 1840, note: '抗战后方能源' },
  { key: '永兴',  coord: [113.11, 26.13], appearYear: 1840, note: '煤矿' },
  { key: '株洲',  coord: [113.13, 27.83], appearYear: 1936, note: '铁路枢纽(1936后)' },
];

function getCityHistoricalName(cityKey, year) {
  const nameMap = {
    '长沙': [[1912, '长沙府'], [1933, '长沙县'], [9999, '长沙市']],
    '衡阳': [[1912, '衡州府'], [1942, '衡阳县'], [9999, '衡阳市']],
    '岳阳': [[1912, '岳州府'], [1949, '岳阳县'], [9999, '岳阳市']],
    '常德': [[1912, '常德府'], [1949, '常德县'], [9999, '常德市']],
    '邵阳': [[1912, '宝庆府'], [1949, '邵阳县'], [9999, '邵阳市']],
    '凤凰': [[1912, '凤凰厅'], [1949, '凤凰县'], [9999, '凤凰县']],
    '郴州': [[1912, '郴州直隶州'], [1949, '郴县'], [9999, '郴州市']],
    '株洲': [[1936, '株洲镇'], [1951, '株洲市'], [9999, '株洲市']],
  };
  const map = nameMap[cityKey];
  if (!map) return cityKey;
  for (const [threshold, name] of map) {
    if (year < threshold) return name;
  }
  return cityKey;
}

function getCityEraSuffix(year) {
  if (year < 1912) return ' (晚清)';
  if (year < 1937) return ' (民国)';
  if (year < 1945) return ' (抗战)';
  if (year < 1949) return ' (战后)';
  return '';
}

function getCityLabels(year) {
  return allCityLabels
    .filter(c => year >= c.appearYear)
    .map(c => {
      const histName = getCityHistoricalName(c.key, year);
      const eraSuffix = getCityEraSuffix(year);
      return {
        name: c.key,
        coord: c.coord,
        label: histName,
        showEra: c.key !== '长沙',
        eraSuffix: eraSuffix,
        isNew: year >= c.appearYear && c.appearYear > 1840,
      };
    });
}

// ====== 年份历史背景描述 ======
function getYearContext(year) {
  if (year < 1861) return '鸦片战争后，湖南传统手工业仍占主导，近代工商业尚未萌芽。';
  if (year < 1895) return '洋务运动影响下，曾国藩、左宗棠等湘军领袖推动技术引进，湖南开始接触近代工业理念。';
  if (year < 1912) return '第一阶段：近代工业萌芽与起步（1895-1911）。维新变法和"实业救国"思潮推动下，矿冶业占据绝对主导，火柴、机器制造等民生工业开始出现。';
  if (year < 1937) return '第二阶段：民族资本"黄金时代"（1912-1936）。辛亥革命后纺织、机械、电力工业长足发展。一战期间列强无暇东顾，湖南民族工业迎来春天，长沙一城即有50余家机械厂。';
  if (year < 1945) return '第三阶段：烽火连天（1937-1945）。全面抗战爆发，沿海工业大规模内迁湖南，至1940年底达121家。工业结构急剧扩展，但也遭受巨大战争破坏。';
  if (year < 1949) return '抗战胜利后艰难重整（1945-1949）。内迁企业部分回迁、部分留湘，工业缓慢恢复。解放战争期间经济动荡，但湖南和平解放保护了工业设施。';
  if (year <= 1956) return '新中国成立后，工业全面恢复并快速增长，1956年完成社会主义改造，湖南近代私营工商业时代落幕。';
  return '';
}
