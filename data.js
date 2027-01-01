// 颜色常量库
/*const FC = {
	LIUGUANG: { color: 'linear-gradient(90deg, #2BFEFF, #B9B6FF 25%, #FF93FF 50%, #BEA4FF 75%, #49C3FF)', priority: 1 },
	SHUIJING: { color: 'linear-gradient(90deg, #EC7843, #EF8C5D 25%, #F0AD75 50%, #EDBD62 75%, #EABF4D)', priority: 2 },
	CIHUA: { color: '#b25bd7', priority: 3 },
	JIN: { color: '#3b95de', priority: 4 },
	LUOLEI: { color: '#178128', priority: 5 },
	MIWU: { color: '#7293b0', priority: 6 },
	YGC: { color: 'linear-gradient(to bottom, #E8F0F8, #CFDCE8, #B6C6D6, #9AABBF)', priority: 1 },
	YDC: { color: 'linear-gradient(to bottom, #D8F0D2, #B0D9A8, #8FC08A, #6AA66B)', priority: 2 },
	YHT: { color: 'linear-gradient(to bottom, #B8E1FC, #8FC9F0, #6BB0DA, #4A8FC0)', priority: 3 },
	YM: { color: 'linear-gradient(to bottom, #E5D0FF, #D6BAF2, #C5A0E5, #B285D9, #9F6ACC, #8C4FB5)', priority: 4 },
	YHS: { color: 'linear-gradient(to bottom, #FFD4A3, #F9A26C, #E2712E, #B8420C)', priority: 5 },
	HYH: { color: 'linear-gradient(to bottom, #C6E6FF, #A5ADFF, #BBA5FF, #D2A9FF, #B386FF)', priority: 6 },
};*/

const FC = {
  LIUGUANG: { color: 'linear-gradient(90deg, #29f1f2, #b0adf2 25%, #f28cf2 50%, #b59cf2 75%, #45b9f2)', priority: 1 },
  SHUIJING: { color: 'linear-gradient(90deg, #e07240, #e38558 25%, #e4a46f 50%, #e1b45d 75%, #deb549)', priority: 2 },
  CIHUA: { color: '#bb60e2', priority: 3 },
  JIN: { color: '#3e9ce9', priority: 4 },
  LUOLEI: { color: '#18872a', priority: 5 },
  MIWU: { color: '#789ab9', priority: 6 },
  YGC: { color: 'linear-gradient(to bottom, #f4fcff, #d9e7f4, #bfd0e1, #a2b4c9)', priority: 1 },
  YDC: { color: 'linear-gradient(to bottom, #e3fcdd, #b9e4b0, #96ca91, #6fae70)', priority: 2 },
  YHT: { color: 'linear-gradient(to bottom, #c1ecff, #96d3fc, #70b9e5, #4e96ca)', priority: 3 },
  YM: { color: 'linear-gradient(to bottom, #f0daff, #e1c3fe, #cfa8f0, #bb8ce4, #a76fd6, #9353be)', priority: 4 },
  YHS: { color: 'linear-gradient(to bottom, #ffdfab, #ffaa71, #ed7730, #c1450d)', priority: 5 },
  HYH: { color: 'linear-gradient(to bottom, #d0f2ff, #adb6ff, #c4adff, #ddb1ff, #bc8dff)', priority: 6 },
};

// 果王参赛详情: 图片类型路径数组(全局), guowangInfo.lines[].img 以此索引引用, 缺省用首个
const GUOWANG_IMGS = [
	'img/misc/fengkuangbi.png',
	'img/misc/yueqiubi.png',
];

// 标签库
const tagLibrary = {
	// 部分数据来自:https://www.bilibili.com/opus/1170360012470484992
	'xingkong0': { id: 'xingkong0', name: '星空', times: 40, level: 0, fillColor: FC.LIUGUANG.color, priority: FC.LIUGUANG.priority, synthesis: [], synDel: [] },
	
	'liuguang0': { id: 'liuguang0', name: '流光', times: 30, level: 0, fillColor: FC.LIUGUANG.color, priority: FC.LIUGUANG.priority, synthesis: [], synDel: [] },
	'nihong2': { id: 'nihong2', name: '霓虹', times: 18, level: 2, fillColor: FC.LIUGUANG.color, priority: FC.LIUGUANG.priority, synthesis: [], synDel: [] },
	
	'shuijing0': { id: 'shuijing0', name: '水晶', times: 20, level: 0, fillColor: FC.SHUIJING.color, priority: FC.SHUIJING.priority, synthesis: [], synDel: [] },
	'jin0': { id: 'jin0', name: '金', times: 10, level: 0, fillColor: FC.JIN.color, priority: FC.JIN.priority, synthesis: [], synDel: [] },
	'yin0': { id: 'yin0', name: '银', times: 3, level: 0, fillColor: FC.LUOLEI.color, priority: FC.LUOLEI.priority, synthesis: [], synDel: [] },
	'huancai2': { id: 'huancai2', name: '幻彩', times: 3, level: 2, fillColor: FC.SHUIJING.color, priority: FC.SHUIJING.priority+0.18, synthesis: [], synDel: [] },
	'chengzuan2': { id: 'chengzuan2', name: '橙钻', times: 18, level: 2, fillColor: FC.SHUIJING.color, priority: FC.SHUIJING.priority+0.2, synthesis: ['liangjingjing2', 'hupo2'], synDel: ['liangjingjing2', 'hupo2', 'shengji2'] },
	'liuhuo2': { id: 'liuhuo2', name: '流火', times: 15, level: 2, fillColor: FC.SHUIJING.color, priority: FC.SHUIJING.priority+0.1, synthesis: ['taiyangyaoban2', 'zhuore2'], synDel: ['taiyangyaoban2', 'zhuore2']}, 
	
	'shupian1': { id: 'shupian1', name: '薯片', times: 1.5, level: 1, fillColor: FC.CIHUA.color, priority: FC.CIHUA.priority, synthesis: [], synDel: [] },
	'lianti1': { id: 'lianti1', name: '连体', times: 1.5, level: 1, fillColor: FC.CIHUA.color, priority: FC.CIHUA.priority, synthesis: [], synDel: [] },
	'fangxing1': { id: 'fangxing1', name: '方形', times: 1.5, level: 1, fillColor: FC.CIHUA.color, priority: FC.CIHUA.priority, synthesis: [], synDel: [] },
	'tanghulu1': { id: 'tanghulu1', name: '糖葫芦', times: 1.5, level: 1, fillColor: FC.CIHUA.color, priority: FC.CIHUA.priority, synthesis: [], synDel: [] },
	'xiangjiaohou1': { id: 'xiangjiaohou1', name: '香蕉猴', times: 2, level: 1, fillColor: FC.SHUIJING.color, priority: FC.SHUIJING.priority, synthesis: [], synDel: [] },
	'wanshengye1': { id: 'wanshengye1', name: '万圣夜', times: 2, level: 1, fillColor: FC.SHUIJING.color, priority: FC.SHUIJING.priority, synthesis: [], synDel: [] },
	'huangguashe1': { id: 'huangguashe1', name: '黄瓜蛇', times: 2.5, level: 1, fillColor: FC.SHUIJING.color, priority: FC.SHUIJING.priority, synthesis: [], synDel: [] },
	'xiaorikui1': { id: 'xiaorikui1', name: '笑日葵', times: 10, level: 1, fillColor: FC.LIUGUANG.color, priority: FC.LIUGUANG.priority, synthesis: [], synDel: [] },
	
	'chaoshi2': { id: 'chaoshi2', name: '潮湿', times: 1, level: 2, fillColor: FC.MIWU.color, priority: FC.MIWU.priority+0.2, synthesis: [], synDel: [] },
	'zhanli2': { id: 'zhanli2', name: '颤栗', times: 1, level: 2, fillColor: FC.MIWU.color, priority: FC.MIWU.priority, synthesis: [], synDel: [] },
	'shengji2': { id: 'shengji2', name: '生机', times: 2, level: 2, fillColor: FC.MIWU.color, priority: FC.MIWU.priority+0.55, synthesis: [], synDel: [] },
	'miwu2': { id: 'miwu2', name: '迷雾', times: 2, level: 2, fillColor: FC.MIWU.color, priority: FC.MIWU.priority+0.3, synthesis: [], synDel: [] },
	'fuxue2': { id: 'fuxue2', name: '覆雪', times: 2, level: 2, fillColor: FC.MIWU.color, priority: FC.MIWU.priority+0.1, synthesis: [], synDel: [] },
	'shachen2': { id: 'shachen2', name: '沙尘', times: 2, level: 2, fillColor: FC.MIWU.color, priority: FC.MIWU.priority+0.28, synthesis: [], synDel: [] },
	'jieshuang2': { id: 'jieshuang2', name: '结霜', times: 2, level: 2, fillColor: FC.MIWU.color, priority: FC.MIWU.priority+0.26, synthesis: [], synDel: [] },
	'zhuore2': { id: 'zhuore2', name: '灼热', times: 2, level: 2, fillColor: FC.MIWU.color, priority: FC.MIWU.priority+0.5, synthesis: [], synDel: [] },
	
	'luolei2': { id: 'luolei2', name: '落雷', times: 3, level: 2, fillColor: FC.LUOLEI.color, priority: FC.LUOLEI.priority, synthesis: [], synDel: [] },
	'bingdong2': { id: 'bingdong2', name: '冰冻', times: 4, level: 2, fillColor: FC.LUOLEI.color, priority: FC.LUOLEI.priority+0.1, synthesis: ['chaoshi2', 'jieshuang2'], synDel: ['chaoshi2', 'jieshuang2'], synKeep: ['chaoshi2'], },
	'yunshi2': { id: 'yunshi2', name: '陨石', times: 3, level: 2, fillColor: FC.LUOLEI.color, priority: FC.LUOLEI.priority+0.2, synthesis: [], synDel: [] },
	'taohua2': { id: 'taohua2', name: '陶化', times: 4, level: 2, fillColor: FC.LUOLEI.color, priority: FC.LUOLEI.priority+0.15, synthesis: ['chaoshi2', 'shachen2'], synDel: ['shachen2'], synKeep: ['chaoshi2'] },
	
	'cihua2': { id: 'cihua2', name: '瓷化', times: 8, level: 2, fillColor: FC.CIHUA.color, priority: FC.CIHUA.priority, synthesis: ['taohua2', 'zhuore2'], synDel: ['taohua2', 'zhuore2'] },
	'liangjingjing2': { id: 'liangjingjing2', name: '亮晶晶', times: 10, level: 2, fillColor: FC.CIHUA.color, priority: FC.CIHUA.priority+0.2, synthesis: [], synDel: [] },
	'xinghuan2': { id: 'xinghuan2', name: '星环', times: 10, level: 2, fillColor: FC.CIHUA.color, priority: FC.CIHUA.priority+0.1, synthesis: [], synDel: [] },
	'rishi2': { id: 'rishi2', name: '日蚀', times: 10, level: 2, fillColor: FC.CIHUA.color, priority: FC.CIHUA.priority+0.25, synthesis: [], synDel: [] },
	'huayu2': { id: 'huayu2', name: '花雨', times: 7, level: 2, fillColor: FC.CIHUA.color, priority: FC.CIHUA.priority+0.25, synthesis: [], synDel: [] },
	
	'taiyangyaoban2': { id: 'taiyangyaoban2', name: '太阳耀斑', times: 5, level: 2, fillColor: FC.JIN.color, priority: FC.JIN.priority+0.5, synthesis: [], synDel: [] },
	'hupo2': { id: 'hupo2', name: '琥珀', times: 4.5, level: 2, fillColor: FC.JIN.color, priority: FC.JIN.priority+0.82, synthesis: ['chaoshi2', 'shengji2'], synDel: ['chaoshi2', 'shengji2'] },
	'yicai2': { id: 'yicai2', name: '异彩', times: 1.5, level: 2, fillColor: FC.JIN.color, priority: FC.JIN.priority+0.55, synthesis: [], synDel: [] },
	'caihong2': { id: 'caihong2', name: '彩虹', times: 5, level: 2, fillColor: FC.JIN.color, priority: FC.JIN.priority+0.3, synthesis: [], synDel: [] },
	'yingguang2': { id: 'yingguang2', name: '荧光', times: 5, level: 2, fillColor: FC.JIN.color, priority: FC.JIN.priority+0.4, synthesis: [], synDel: [] },
	'anwu2': { id: 'anwu2', name: '暗雾', times: 6, level: 2, fillColor: FC.JIN.color, priority: FC.JIN.priority+0.51, synthesis: [], synDel: [] },
	
	'huoshaoyun2': { id: 'huoshaoyun2', name: '火烧云', times: 5, level: 2, fillColor: FC.JIN.color, priority: FC.JIN.priority+0.908, synthesis: [], synDel: [] },
	'youyounangua2': { id: 'youyounangua2', name: '幽幽南瓜', times: 5, level: 2, fillColor: FC.JIN.color, priority: FC.JIN.priority+0.91, synthesis: [], synDel: [] },
	'guzhang2': { id: 'guzhang2', name: '故障', times: 5, level: 2, fillColor: FC.JIN.color, priority: FC.JIN.priority+0.7, synthesis: [], synDel: [] },
	'hajimi2': { id: 'hajimi2', name: '哈基咪', times: 5, level: 2, fillColor: FC.JIN.color, priority: FC.JIN.priority+0.9, synthesis: [], synDel: [] },
	'jinbi2': { id: 'jinbi2', name: '金币', times: 5, level: 2, fillColor: FC.JIN.color, priority: FC.JIN.priority+0.6, synthesis: [], synDel: [] },
	'xueyue2': { id: 'xueyue2', name: '血月', times: 5, level: 2, fillColor: FC.JIN.color, priority: FC.JIN.priority, synthesis: [], synDel: [] },
	'youhun2': { id: 'youhun2', name: '幽魂', times: 5, level: 2, fillColor: FC.JIN.color, priority: FC.JIN.priority+0.05, synthesis: [], synDel: [] },
	'jinghunye2': { id: 'jinghunye2', name: '惊魂夜', times: 5, level: 2, fillColor: FC.JIN.color, priority: FC.JIN.priority+0.1, synthesis: [], synDel: [] },
	'jiguang2': { id: 'jiguang2', name: '极光', times: 5, level: 2, fillColor: FC.JIN.color, priority: FC.JIN.priority+0.2, synthesis: [], synDel: [] },
	'caichen2': {id: 'caichen2',  name: '彩尘',  times: 5,  level:2, fillColor: FC.JIN.color,  priority: FC.JIN.priority+0.8,  synthesis: [], synDel: []}, 
	'shanshanliuxing2':{id: 'shanshanliuxing2',  name: '闪闪流星',  times: 5,  level:2, fillColor: FC.JIN.color,  priority: FC.JIN.priority+0.912,  synthesis: [], synDel: []},
	
};

// 标签组
const tagGroups = {
	'group_basic': { tags: ['liuguang0', 'shuijing0', 'jin0', 'yin0', 'chaoshi2', 'zhanli2', 'shengji2', 'miwu2', 'fuxue2', 'shachen2', 'jieshuang2', 'zhuore2', 'luolei2', 'caihong2', 'yingguang2', 'liangjingjing2', 'nihong2', 'bingdong2', 'taohua2', 'cihua2', 'yicai2', 'huancai2', 'hupo2', 'chengzuan2','yunshi2', 'xingkong0', 'rishi2', 'anwu2', 'taiyangyaoban2', 'liuhuo2', 'huayu2'] },
	'group_tudou': { tags: ['shupian1'] },
	'group_huanggua': { tags: ['huangguashe1'] },
	'group_xigua': { tags: ['fangxing1'] },
	'group_pingguo': { tags: ['tanghulu1'] },
	'group_xiangjiao': { tags: ['xiangjiaohou1'] },
	'group_nangua': { tags: ['wanshengye1'] },
	'group_caomei': { tags: ['lianti1'] },
	'group_xiangrikui': { tags: ['xiaorikui1'] },
	
	'group_activity': { tags: [
	    'huoshaoyun2',
		'youyounangua2',
		'xinghuan2',
		'caichen2',
		'guzhang2',
		'hajimi2',
		'jinbi2',
		'youhun2',
		'jinghunye2',
		'xueyue2',
		'jiguang2',
		'shanshanliuxing2',
	] },
};

const exclusiveGroups = [
	{ id: 'exclusive_L0', tags: ['xingkong0', 'liuguang0', 'shuijing0', 'jin0', 'yin0'] }, 
	{ id: 'exclusive_liuhuo_cihua', tags: ['liuhuo2', 'cihua2'] },
	{ id: 'exclusive_huancai_yicai', tags: ['huancai2', 'yicai2'] },
];

// 作物数据
// mutImage(可缺省): 专属突变作物图片 — 计算页勾选专属突变或列表"全部"模式时替换显示, 取消/其他模式回原图
const itemsData = [
	// 幻彩
	{ id: 'item_mantuoluo_0', name: '曼陀罗', basePrice: 0, maxWeight: 999, growthSpeed: -404, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.HYH.color, priority: FC.HYH.priority,
	    story:{body:'第4届果王争霸赛奖励'},
	},

	{ id: 'item_fengshu', name: '枫树', basePrice: 9721.2773, maxWeight: 20.4, growthSpeed: 1080, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.HYH.color, priority: FC.HYH.priority,
	},
	{ id: 'item_xuelian', name: '雪莲', basePrice: 56996.64, maxWeight: 10.2, growthSpeed: 2400, categories: ['cat_putong', 'cat_guowang_yuce'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.HYH.color, priority: FC.HYH.priority,
	},
	{ id: 'item_yinxing', name: '银杏', basePrice: 93750.6, maxWeight: 5.1, growthSpeed: 4318.1438, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.HYH.color, priority: FC.HYH.priority, },
	{ id: 'item_chenjingdefengxiangnangua', name: '沉静的疯象南瓜', basePrice: 8781.526, maxWeight: 45.2, growthSpeed: 799.12, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.HYH.color, priority: FC.HYH.priority },

	{ id: 'item_qiushuixian', name: '秋水仙', basePrice: 10342.25, maxWeight: 34, growthSpeed: 705.8824, categories: ['cat_putong', 'cat_guowang_yuce'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.HYH.color, priority: FC.HYH.priority,
	},
	{ id: 'item_tiaowudeshidaila', name: '跳舞的柿黛拉', basePrice: 8781.526, maxWeight: 45.2, growthSpeed: 799.12, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.HYH.color, priority: FC.HYH.priority,
	},
	{ id: 'item_linglanyouyou', name: '铃兰幽幽', basePrice: 12082.314, maxWeight: 23.8, growthSpeed: 1399.16, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.HYH.color, priority: FC.HYH.priority,
		story:{body:'第3届果王争霸赛奖励'} },
	{ id: 'item_matilian', name: '马蹄莲', basePrice: 5081.2, maxWeight: 17, growthSpeed: 571.77, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.HYH.color, priority: FC.HYH.priority },
	{ id: 'item_luhui', name: '芦荟', basePrice: 54680.7809, maxWeight: 10.2, growthSpeed: 2400, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.HYH.color, priority: FC.HYH.priority,
		guowangInfo:{lines:[{date:'2026-07-26', t1:'54.6亿', t100:'33亿'}]},
		story:{body:'曾经的常驻种子，于 2026.10.29 下线，据说后来能在种子合成概率获得'},
	},
	{ id: 'item_huolonggou', name: '火龙狗', basePrice: 10881.881, maxWeight: 34, growthSpeed: 990, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.HYH.color, priority: FC.HYH.priority,
	},
	
	{ id: 'item_yuechanchu', name: '月蟾蜍', basePrice: 9797.8, maxWeight: 34, growthSpeed: 990, categories: ['cat_putong', 'cat_guowang_yuce'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.HYH.color, priority: FC.HYH.priority },
	{ id: 'item_bianhua', name: '彼岸花', basePrice: 49684.72, maxWeight: 10.2, growthSpeed: 2908.5, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.HYH.color, priority: FC.HYH.priority,
		guowangInfo:{lines:[{date:'2026-08-02', t1:'66.9亿', t100:'36.2亿'}]}},
	{ id: 'item_yuetu', name: '月兔', basePrice: 11154.54, maxWeight: 23.8, growthSpeed: 1523, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.HYH.color, priority: FC.HYH.priority,
		story:{body:'第2届果王争霸赛奖励'} },
	{ id: 'item_hongbaoguo', name: '红包果', basePrice: 80883.11, maxWeight: 5.1, growthSpeed: 5125, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.HYH.color, priority: FC.HYH.priority,
		story:{body:'2026年春节活动种子，估计下一次春节会返场'},
	},
	{ id: 'item_xingkongmeigui', name: '星空玫瑰', basePrice: 33134.09, maxWeight: 10.2, growthSpeed: 2966.6, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.HYH.color, priority: FC.HYH.priority,
		guowangInfo:{lines:[{date:'2026-08-09', t1:'47.9亿', t100:'27.9亿'}]}},
	{ id: 'item_huanyuehua', name: '幻月花', basePrice: 8368.833, maxWeight: 23.8, growthSpeed: 1142, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.HYH.color, priority: FC.HYH.priority,
		guowangInfo:{lines:[{date:'2026-04-12', img:1, t1:'35.8亿', t100:'19.9亿'}]}},
	{ id: 'item_yueyingmei', name: '月影梅', basePrice: 75418, maxWeight: 3.4, growthSpeed: 4022.5, categories: ['cat_putong', 'cat_guowang', 'cat_guowang_yuce'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.HYH.color, priority: FC.HYH.priority },
	
	{ id: 'item_moguichaotianjiao', name: '魔鬼朝天椒', basePrice: 33143.6022, maxWeight: 10.2, growthSpeed: 2400, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.HYH.color, priority: FC.HYH.priority,
		story:{body:'第1届果王争霸赛奖励'} },
	{ id: 'item_pantao', name: '蟠桃', basePrice: 8780.9359, maxWeight: 20.4, growthSpeed: 1332.353, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.HYH.color, priority: FC.HYH.priority,
		guowangInfo:{lines:[{date:'2026-01-25', t1:'19.4亿', t100:'12.3亿'}]}},
	{ id: 'item_xianrenzhangxiang', name: '仙人掌象', basePrice: 9525.0487, maxWeight: 34, growthSpeed: 720, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.HYH.color, priority: FC.HYH.priority,
		guowangInfo:{lines:[{date:'2026-03-22', t1:'49.2亿', t100:'38亿'}]},
		story:{body:'谁敢闻'},
	},
	{ id: 'item_jingqigu', name: '惊奇菇', basePrice: 49659, maxWeight: 10.2, growthSpeed: 2400, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.HYH.color, priority: FC.HYH.priority,
		guowangInfo:{lines:[{date:'2026-03-15', t1:'44.5亿', t100:'31.4亿'}]}},
	{ id: 'item_putao', name: '葡萄', basePrice: 24836.8915, maxWeight: 10.2, growthSpeed: 2400, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.HYH.color, priority: FC.HYH.priority,
		guowangInfo:{lines:[{date:'2026-01-25', t1:'21亿', t100:'15.9亿'}]}},
	{ id: 'item_dawangju', name: '大王菊', basePrice: 24833.3587, maxWeight: 10.2, growthSpeed: 2400, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.HYH.color, priority: FC.HYH.priority,
		guowangInfo:{lines:[{date:'2026-01-04', t1:'21.2亿', t100:'14.6亿'}]}},
	{ id: 'item_songguo', name: '松果', basePrice: 4614.5318, maxWeight: 17, growthSpeed: 570, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.HYH.color, priority: FC.HYH.priority,
		guowangInfo:{lines:[{date:'2026-01-11', t1:'8.1亿', t100:'4.9亿'}]}},
	{ id: 'item_xiangrikui', name: '向日葵', basePrice: 370.3206, maxWeight: 51, growthSpeed: 80, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_xiangrikui', 'group_activity'], fillColor: FC.HYH.color, priority: FC.HYH.priority, mutImage: 'img/crops/item_xiangrikui_xiaorikui.png',
		guowangInfo:{lines: [{ date: '2026-01-18', t1: '12.9亿', t100: '3.8亿' }, { date: '2026-08-16', t1: '24.7亿', t100: '6.9亿' }]},
		story:{body:'获得笑日葵突变后价值高于月兔，否则是至臻作物中价值最低的'},
	},

	// 橙
	{ id: 'item_zanghonghua', name: '藏红花', basePrice: 4273.2668, maxWeight: 20.4,  growthSpeed: 571.77, categories: ['cat_putong', 'cat_guowang_yuce'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.YHS.color, priority: FC.YHS.priority },
	{ id: 'item_lingzhi', name: '灵芝', basePrice: 303.8587, maxWeight: 61.2,  growthSpeed: 0, categories: ['cat_putong', 'cat_guowang_yuce'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.YHS.color, priority: FC.YHS.priority },
	{ id: 'item_miludefengxiangnangua', name: '迷路的疯象南瓜', basePrice: 955.438, maxWeight: 42.5,  growthSpeed: 0, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.YHS.color, priority: FC.YHS.priority },
	
	{ id: 'item_tinggedeshidaila', name: '听歌的柿黛拉', basePrice: 783.386, maxWeight: 42.5,  growthSpeed: 87.53, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.YHS.color, priority: FC.YHS.priority },
	{ id: 'item_youzi', name: '柚子', basePrice: 225.22, maxWeight: 61.2,  growthSpeed: 67.34, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.YHS.color, priority: FC.YHS.priority,
		guowangInfo:{lines:[{date:'2026-08-09', t1:'3.3亿', t100:'1.6亿'}]}},
	{ id: 'item_bocai', name: '菠菜', basePrice: 3880.3, maxWeight: 20.4,  growthSpeed: 495.7627, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.YHS.color, priority: FC.YHS.priority,
		guowangInfo:{lines:[{date:'2026-08-16', t1:'12.1亿', t100:'6.1亿'}]}},

	{ id: 'item_yueheguo', name: '月核果', basePrice: 3387.512, maxWeight: 17, growthSpeed: 460, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.YHS.color, priority: FC.YHS.priority,
		guowangInfo:{lines:[{date:'2026-03-22', img:1, t1:'6.7亿', t100:'3.6亿'}]}},
	{ id: 'item_yeguangteng', name: '液光藤', basePrice: 3512.968, maxWeight: 20.4, growthSpeed: 520, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.YHS.color, priority: FC.YHS.priority,
		guowangInfo:{lines:[{date:'2026-04-05', img:1, t1:'11.1亿', t100:'6.4亿'}]}},

	{ id: 'item_mihoutao', name: '猕猴桃', basePrice: 2147.9813, maxWeight: 13.6, growthSpeed: 278, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.YHS.color, priority: FC.YHS.priority,
		guowangInfo:{lines:[{date:'2026-01-11', t1:'2.6亿', t100:'1.2亿'}]}},
	{ id: 'item_caomei', name: '草莓', basePrice: 8702.3915, maxWeight: 8.5, growthSpeed: 888, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_caomei', 'group_activity'], fillColor: FC.YHS.color, priority: FC.YHS.priority, mutImage: 'img/crops/item_caomei_lianti.png',
		guowangInfo:{lines:[{date:'2026-03-29', t1:'7.8亿', t100:'3.7亿'}]}},
	{ id: 'item_lizhi', name: '荔枝', basePrice: 790.1983, maxWeight: 23.8, growthSpeed: 135, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.YHS.color, priority: FC.YHS.priority,
		guowangInfo:{lines:[{date:'2026-08-09', t1:'2.6亿', t100:'1.3亿'}]}},
	{ id: 'item_liulian', name: '榴莲', basePrice: 202.944, maxWeight: 61.2, growthSpeed: 55.55, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.YHS.color, priority: FC.YHS.priority,
		guowangInfo:{lines:[{date:'2026-08-02', t1:'2.6亿', t100:'1.3亿'}]}},
	
	// 紫
	{ id: 'item_mangguo', name: '芒果', basePrice: 5010.4482, maxWeight: 8.5, growthSpeed: 0, categories: ['cat_putong', 'cat_guowang', 'cat_guowang_yuce'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.YM.color, priority: FC.YM.priority },
	
	{ id: 'item_longyan', name: '龙眼', basePrice: 4319.81, maxWeight: 8.5, growthSpeed: 438.7755, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.YM.color, priority: FC.YM.priority,
		guowangInfo:{lines:[{date:'2026-07-26', t1:'3.2亿', t100:'1.4亿'}]}},
	{ id: 'item_shizi', name: '柿子', basePrice: 236.5, maxWeight: 37.4, growthSpeed: 45.5122, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.YM.color, priority: FC.YM.priority,
		guowangInfo:{lines:[{date:'2026-08-09', t1:'2.2亿', t100:'1.1亿'}]}},

	{ id: 'item_yuemei', name: '月莓', basePrice: 3920.926, maxWeight: 8.5, growthSpeed: 375, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.YM.color, priority: FC.YM.priority,
		guowangInfo:{lines:[{date:'2026-04-12', img:1, t1:'2.7亿', t100:'1.4亿'}]}},
	{ id: 'item_xingyecai', name: '星叶菜', basePrice: 3973.084, maxWeight: 10.2, growthSpeed: 416, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.YM.color, priority: FC.YM.priority,
		guowangInfo:{lines:[{date:'2026-04-12', img:1, t1:'3.7亿', t100:'2.2亿'}]}},

	{ id: 'item_pingguo', name: '苹果', basePrice: 188.7409, maxWeight: 37.4, growthSpeed: 40.5, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_pingguo', 'group_activity'], fillColor: FC.YM.color, priority: FC.YM.priority, mutImage: 'img/crops/item_pingguo_tanghulu.png',
		guowangInfo:{lines:[{date:'2026-01-18', t1:'8978万', t100:'4416万'}]}},
	{ id: 'item_shiliu', name: '石榴', basePrice: 527.5836, maxWeight: 20.4, growthSpeed: 83.5, categories: ['cat_putong', 'cat_guowang', 'cat_guowang_yuce'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.YM.color, priority: FC.YM.priority },
	{ id: 'item_xiangjiao', name: '香蕉', basePrice: 2484.6553, maxWeight: 10.2, growthSpeed: 280, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_xiangjiao', 'group_activity'], fillColor: FC.YM.color, priority: FC.YM.priority, mutImage: 'img/crops/item_xiangjiao_xiangjiaohou.png',
		guowangInfo:{lines:[{date:'2026-01-18', t1:'1.8亿', t100:'7336万'}]}},
	{ id: 'item_chelizi', name: '车厘子', basePrice: 1657.661, maxWeight: 10.2, growthSpeed: 166, categories: ['cat_putong', 'cat_guowang_yuce'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.YM.color, priority: FC.YM.priority },
	{ id: 'item_nangua', name: '南瓜', basePrice: 12.9595, maxWeight: 204, growthSpeed: 6.5, categories: ['cat_putong', 'cat_guowang_yuce'], tagGroups: ['group_basic', 'group_nangua', 'group_activity'], fillColor: FC.YM.color, priority: FC.YM.priority, mutImage: 'img/crops/item_nangua_wanshengye.png' },
	{ id: 'item_yezi', name: '椰子', basePrice: 145.9826, maxWeight: 40.8, growthSpeed: 32.5, categories: ['cat_putong', 'cat_guowang_yuce'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.YM.color, priority: FC.YM.priority },

	// 蓝
	{ id: 'item_lanmei', name: '蓝莓',  basePrice: 113.4475, maxWeight: 40.8,  growthSpeed: 27.9928, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.YHT.color, priority: FC.YHT.priority,
		guowangInfo:{lines:[{date:'2026-08-16', t1:'1.1亿', t100:'7150万'}]}},
	{ id: 'item_huasheng', name: '花生',  basePrice: 2858.96, maxWeight: 5.1,  growthSpeed: 207.1111, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.YHT.color, priority: FC.YHT.priority,
		guowangInfo:{lines:[{date:'2026-08-02', t1:'1.1亿', t100:'6858万'}]}},

	{ id: 'item_yuehuanguo', name: '月环果', basePrice: 321.9977, maxWeight: 20.4, growthSpeed: 58, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.YHT.color, priority: FC.YHT.priority,
		guowangInfo:{lines:[{date:'2026-03-29', img:1, t1:'6840万', t100:'3401万'}]}},
	{ id: 'item_yinhuitai', name: '银辉苔', basePrice: 3045.368, maxWeight: 5.1, growthSpeed: 280, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.YHT.color, priority: FC.YHT.priority,
		guowangInfo:{lines:[{date:'2026-04-05', img:1, t1:'9592万', t100:'5361万'}]}},

	{ id: 'item_mianhua', name: '棉花', basePrice: 2578.4733, maxWeight: 5.2, growthSpeed: 200, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.YHT.color, priority: FC.YHT.priority,
		guowangInfo:{lines:[{date:'2026-08-16', t1:'1.2亿', t100:'6133万'}]}},
	{ id: 'item_baicai', name: '白菜', basePrice: 579.8508, maxWeight: 10.2, growthSpeed: 80, categories: ['cat_putong', 'cat_guowang_yuce'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.YHT.color, priority: FC.YHT.priority },
	{ id: 'item_li', name: '梨', basePrice: 484.155, maxWeight: 13.6, growthSpeed: 75, categories: ['cat_putong', 'cat_guowang_yuce'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.YHT.color, priority: FC.YHT.priority },
	{ id: 'item_xigua', name: '西瓜', basePrice: 10.7111, maxWeight: 170, growthSpeed: 6, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_xigua', 'group_activity'], fillColor: FC.YHT.color, priority: FC.YHT.priority, mutImage: 'img/crops/item_xigua_fangxing.png',
		guowangInfo:{lines:[{date:'2026-01-25', t1:'7598万', t100:'4102万'}, {date:'2026-04-05', t1:'7968万', t100:'2876万'}]}},
	{ id: 'item_juzi', name: '橘子', basePrice: 537.9143, maxWeight: 13.6, growthSpeed: 75, categories: ['cat_putong', 'cat_guowang_yuce'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.YHT.color, priority: FC.YHT.priority },
	{ id: 'item_yumi', name: '玉米', basePrice: 103.5216, maxWeight: 40.8, growthSpeed: 27.78, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.YHT.color, priority: FC.YHT.priority,
		guowangInfo:{lines:[{date:'2026-01-11', t1:'5808万', t100:'2734万'}]}},
	{ id: 'item_qianniuhua', name: '牵牛花', basePrice: 2108.1851, maxWeight: 5.1, growthSpeed: 200, categories: ['cat_putong', 'cat_guowang_yuce'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.YHT.color, priority: FC.YHT.priority },

	// 绿
	{ id: 'item_yuedengcao', name: '月灯草', basePrice: 1503.785, maxWeight: 5.1, growthSpeed: 205, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.YDC.color, priority: FC.YDC.priority,
		guowangInfo:{lines:[{date:'2026-03-15', img:1, t1:'4768万', t100:'1674万'}]}},
	{ id: 'item_yuefanqie', name: '月番茄', basePrice: 662.4846, maxWeight: 10.2, growthSpeed: 111, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.YDC.color, priority: FC.YDC.priority,
		guowangInfo:{lines:[{date:'2026-03-22', img:1, t1:'5359万', t100:'2751万'}]}},
	{ id: 'item_dadou', name: '大豆', basePrice: 2579.0104, maxWeight: 3.4, growthSpeed: 275, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.YDC.color, priority: FC.YDC.priority,
		guowangInfo:{lines:[{date:'2026-08-02', t1:'5631万', t100:'2841万'}]}},
	{ id: 'item_zhuzi', name: '竹子', basePrice: 12.2462, maxWeight: 136, growthSpeed: 7.5, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.YDC.color, priority: FC.YDC.priority,
		guowangInfo:{lines:[{date:'2026-01-04', t1:'4607万', t100:'2143万'}]}},
	{ id: 'item_huanggua', name: '黄瓜', basePrice: 215.0425, maxWeight: 13.6, growthSpeed: 50, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_huanggua', 'group_activity'], fillColor: FC.YDC.color, priority: FC.YDC.priority, mutImage: 'img/crops/item_huanggua_huangguashe.png',
		guowangInfo:{lines:[{date:'2026-01-18', t1:'2909万', t100:'1655万'}]}},

	// 灰
	{ id: 'item_yueguangcao', name: '月光草', basePrice: 330.8416, maxWeight: 3.4, growthSpeed: 111, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.YGC.color, priority: FC.YGC.priority,
		guowangInfo:{lines:[{date:'2026-03-15', img:1, t1:'517万', t100:'278万'}]}},
	{ id: 'item_huirangdou', name: '灰壤豆', basePrice: 1351.187, maxWeight: 3.4, growthSpeed: 180, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.YGC.color, priority: FC.YGC.priority,
		guowangInfo:{lines:[{date:'2026-03-29', img:1, t1:'2736万', t100:'1368万'}]}},

	{ id: 'item_tudou', name: '土豆', basePrice: 26.3026, maxWeight: 11.9, growthSpeed: 28.5, categories: ['cat_putong', 'cat_guowang_yuce'], tagGroups: ['group_basic', 'group_tudou', 'group_activity'], fillColor: FC.YGC.color, priority: FC.YGC.priority, mutImage: 'img/crops/item_tudou_shupian.png',
		guowangInfo:{lines:[{date:'2026-01-04', t1:'238万', t100:'124万'}]}},
	{ id: 'item_xianggu', name: '香菇', basePrice: 687.682, maxWeight: 3.4, growthSpeed: 133, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.YGC.color, priority: FC.YGC.priority,
		guowangInfo:{lines:[{date:'2026-07-26', t1:'1454万', t100:'892万'}]}},
	{ id: 'item_fanqie', name: '番茄', basePrice: 66.2398, maxWeight: 10.2, growthSpeed: 33.33, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.YGC.color, priority: FC.YGC.priority,
		guowangInfo:{lines:[{date:'2026-01-25', t1:'528万', t100:'428万'}, {date:'2026-04-12', t1:'546万', t100:'300万'}]}},
	{ id: 'item_bosiju', name: '波斯菊', basePrice: 43.5424, maxWeight: 34, growthSpeed: 17, categories: ['cat_putong'], tagGroups: ['group_basic', 'group_activity'], fillColor: FC.YGC.color, priority: FC.YGC.priority,
		guowangInfo:{lines:[{date:'2026-01-11', t1:'1821万', t100:'1138万'}]}},

];

// ==================== 攻击作物模拟数据 ====================
const battleTagLibrary = {
	'liuguang0': {
		id: 'liuguang0', name: '流光', times: 1, level: 2,
		fillColor: FC.LIUGUANG.color, priority: FC.LIUGUANG.priority + 0.2, synthesis: [], synDel: [],
		desc: '作物攻击+240%，冷却-43%',
		combat: { attackRate: 2.4, cooldownRate: -0.43 }
	},
	'liuhuo2': {
		id: 'liuhuo2', name: '流火', times: 1, level: 2,
		fillColor: FC.SHUIJING.color, priority: FC.SHUIJING.priority, synthesis: [], synDel: [],
		desc: '被命中的敌人将每秒损失0.36%的最大生命值，持续3秒',
		combat: { dotRate: 0.0036, dotDuration: 3 } // 每秒掉 0.36%，持续 3 秒
	},
	'shuijing0':  {
		id: 'shuijing0',  name: '水晶', times: 1, level: 2,
		fillColor: FC.SHUIJING.color, priority: FC.SHUIJING.priority, synthesis: [], synDel: [],
		desc: '作物攻击+160%',
		combat: { attackRate: 1.6 }
	},
	'cihua2': {
		id: 'cihua2', name: '瓷化', times: 1, level: 2,
		fillColor: FC.CIHUA.color, priority: FC.CIHUA.priority, synthesis: [], synDel: [],
		desc: '被命中的敌人将每秒损失0.33%的最大生命值，持续3秒',
		combat: { dotRate: 0.0033, dotDuration: 3 }
	},
	'luolei2': {
		id: 'luolei2', name: '落雷', times: 1, level: 2,
		fillColor: FC.LUOLEI.color, priority: FC.LUOLEI.priority, synthesis: [], synDel: [],
		desc: '被命中的敌人身边的敌人将受到15点伤害',
		combat: { }
	},
	'bingdong2': {
		id: 'bingdong2', name: '冰冻', times: 1, level: 2,
		fillColor: FC.LUOLEI.color, priority: FC.LUOLEI.priority, synthesis: [], synDel: [],
		desc: '被命中的敌人有15%的概率被冰冻，在2秒内无法移动',
		combat: { stunChance: 0.15, stunDuration: 2 }
	},
	'jieshuang2': {
		id: 'jieshuang2', name: '结霜', times: 1, level: 2,
		fillColor: FC.MIWU.color, priority: FC.MIWU.priority, synthesis: [], synDel: [],
		desc: '被命中的敌人将被减速15%，持续3秒',
		combat: { slowRate: 0.15, slowDuration: 3 } // 减速 15%，持续 3 秒
	},
	'zhuore2': {
		id: 'zhuore2', name: '灼热', times: 1, level: 2,
		fillColor: FC.MIWU.color, priority: FC.MIWU.priority, synthesis: [], synDel: [],
		desc: '被命中的敌人将每秒损失0.33%的最大生命值，持续3秒',
		combat: { dotRate: 0.0033, dotDuration: 3 }
	},
};

const battleTagGroups = {
	'group_basic': { tags: ['liuguang0', 'shuijing0', 'liuhuo2', 'cihua2', 'luolei2', 'bingdong2', 'jieshuang2', 'zhuore2']},
};

// growthSpeed=0为施工中, =1为正常.
// baseCooldown=-666为不参与输出推演, 没有攻击.
// 攻击区间(可缺省 maxAttack): 重量区间[minWeight, maxWeight]与攻击区间[minAttack, maxAttack]一一映射(线性插值),
//   输入重量计算出的攻击舍去小数; 未配置 maxAttack 时数轴线段隐藏, 攻击恒为基础攻击(旧幂函数模型 attackPowerK/attackPowerExp 已移除).
//   区间端点(最小/最大攻击、最小/最大冷却)可为实数: 游戏面板按整数显示攻击、1位小数显示冷却, 端点真值需经调试台(debug.html)反推(样本越多越准).

// 最小攻击(可缺省 minAttack): 攻击区间左端=最小重量对应的攻击, 基础攻击(baseAttack)≠最小攻击, 缺省=baseAttack.
// 最小重量(可缺省 minWeight): 重量区间左端, 基础重量(baseWeight)≠最小重量, 缺省=baseWeight;
//   攻击作物的最小重量不按"最大重量×3%"计算(经济作物固定3%), 填写后重量输入钳制到[minWeight, maxWeight], 拖动数轴线段也在该区间.
// 冷却区间(可缺省 minCooldown/maxCooldown): 重量区间[minWeight, maxWeight]与冷却区间[minCooldown, maxCooldown]一一映射(线性插值),
//   重量越小冷却越短; 未配置时冷却恒为基础冷却(旧锚点模型 cooldownWeightBonus 已移除).
// 刷重量取向(可缺省 weightFit): 'max'=重量往最大刷, 攻击数轴照常分色分段+标题评级+分段标值(缺省);
//   'min'=只适合往最小刷(冷却越短越好, 多为攻击特效向), 数轴不分段(静态灯柱纹), 不显示标题评级与分段标值, 仅两端标最值;
//   'both'=往最大/最小刷都合适, 数轴左侧镜像右侧'精锐'、'合格'分段(镜像侧不做标值), 右侧分段标值保留.
// 数轴线段分段起点(可缺省): passStart 合格段起点(默认 基础攻击×2) / topStart 精锐段起点(默认 区间最后5%, 数值舍去小数).
// 填写示例(委屈掌掌): combat: { minWeight: 0.9, baseWeight: 1.35, baseAttack: 27, minAttack: 10, maxAttack: 63, minCooldown: 2.097917, maxCooldown: 2.9825, weightFit: 'max', ... }
//   → 重量区间[0.9, 1.89] 线性映射攻击区间[10, 63]; 各锚点值建议保持线性一致(基准重量1.35恰算出基础攻击27/基础冷却2.5).
const battleItemsData = [
	{
		id: 'item_weiquzhangzhang', name: '委屈掌掌', basePrice: 0, maxWeight: 1.89, growthSpeed: 1,
		categories: ['cat_attack'], tagGroups: ['group_basic'], fillColor: '#f97316', priority: 1,
		story: { body: '向前发射突刺' },
		combat: {
		    minWeight: 0.9,
			baseWeight: 1.35,
			baseAttack: 27,
			baseCooldown: 2.5,
			minCooldown: 2.0979167,
			maxCooldown: 2.9825,
			weightFit: 'max',
			attackType: 'range',
			rangeRadius: 8,
			minAttack: 10,
			maxAttack: 63,
		}
	},
	{
		id: 'item_jianjiaohuahua', name: '尖叫花花', basePrice: 0, maxWeight: 1.47, growthSpeed: 1,
		categories: ['cat_attack'], tagGroups: ['group_basic'], fillColor: '#f97316', priority: 1,
		story: { body: '发射声波造成群体眩晕。参与1次防御或领取防御奖励解锁' },
		combat: {
		    minWeight: 0.7,
			baseWeight: 1.05,
			baseAttack: 17,
			baseCooldown: 4.5,
			minCooldown: 3.7725,
			maxCooldown: 5.373,
			weightFit: 'min',
			attackType: 'range',
			rangeRadius: 10.5,
			minAttack: 6,
			maxAttack: 39,
		}
	},
	{
		id: 'item_duqijiaojiao', name: '赌气椒椒', basePrice: 0, maxWeight: 1.68, growthSpeed: 1,
		categories: ['cat_attack'], tagGroups: ['group_basic'], fillColor: '#f97316', priority: 1,
		story: { body: '朝前方扇形范围喷火。伤害值为最大生命值百分比' },
		combat: {
		    minWeight: 0.8,
			baseWeight: 1.2,
			baseAttack: 14,
			baseCooldown: 3,
			minCooldown: 2.4942125,
			maxCooldown: 3.606945,
			weightFit: 'both',
			attackType: 'range',
			rangeRadius: 10.5,
			minAttack: 5,
			maxAttack: 32,
		}
	},
	{
		id: 'item_pengpengshiliu', name: '砰砰石榴', basePrice: 0, maxWeight: 2.31, growthSpeed: 1,
		categories: ['cat_attack'], tagGroups: ['group_basic'], fillColor: '#f97316', priority: 1,
		story: { body: '投掷石榴籽。蛋仔可靠近成为炮弹' },
		combat: {
		    minWeight: 1.1,
			baseWeight: 1.65,
			baseAttack: 30,
			baseCooldown: 5,
			minCooldown: 4.2083333,
			maxCooldown: 5.95,
			weightFit: 'max',
			attackType: 'single',
			rangeRadius: 16,
			minAttack: 11,
			maxAttack: 70,
		}
	},
	{
		id: 'item_dongdongnangua', name: '咚咚南瓜', basePrice: 0, maxWeight: 1.68, growthSpeed: 1,
		categories: ['cat_attack'], tagGroups: ['group_basic'], fillColor: '#f97316', priority: 1,
		story: { body: '拳法攻击' },
		combat: {
		    minWeight: 0.8,
			baseWeight: 1.2,
			baseAttack: 36,
			baseCooldown: 3.5,
			minCooldown: 2.8875,
			maxCooldown: 4.235,
			weightFit: 'max',
			attackType: 'range',
			rangeRadius: 10.5,
			minAttack: 13,
			maxAttack: 83,
		}
	},
	{
		id: 'item_dundundaxiang', name: '墩墩大象', basePrice: 0, maxWeight: 2.31, growthSpeed: 1,
		categories: ['cat_attack'], tagGroups: ['group_basic'], fillColor: '#f97316', priority: 1,
		story: { body: '拖鞋拍击。收获1000枚攻击作物果实解锁' },
		combat: {
		    minWeight: 1.1,
			baseWeight: 1.65,
			baseAttack: 22,
			baseCooldown: 7,
			minCooldown: 5.81,
			maxCooldown: 8.428,
			weightFit: 'max',
			attackType: 'range',
			rangeRadius: 16,
			minAttack: 8,
			maxAttack: 51,
		}
	},
	{
		id: 'item_baobaoyumi', name: '爆爆玉米', basePrice: 0, maxWeight: 1.89, growthSpeed: 1,
		categories: ['cat_attack'], tagGroups: ['group_basic'], fillColor: '#f97316', priority: 1,
		story: { body: '朝正前方发射玉米粒。收获5000枚攻击作物果实解锁' },
		combat: {
		    minWeight: 0.9,
			baseWeight: 1.35,
			baseAttack: 55,
			baseCooldown: 5.5,
			minCooldown: 4.594425,
			maxCooldown: 6.58669,
			weightFit: 'max',
			attackType: 'single',
			rangeRadius: 16,
			minAttack: 20,
			maxAttack: 128,
		}
	},
	{
		id: 'item_niuniuhuangguashe', name: '扭扭黄瓜蛇', basePrice: 0, maxWeight: 1.89, growthSpeed: 1,
		categories: ['cat_attack'], tagGroups: ['group_basic'], fillColor: '#f97316', priority: 1,
		story: { body: '使用身体进行拍打' },
		combat: {
		    minWeight: 0.9,
			baseWeight: 1.35,
			baseAttack: 39,
			baseCooldown: 3.5,
			minCooldown: 2.8875,
			maxCooldown: 4.235,
			weightFit: 'max',
			attackType: 'single',
			rangeRadius: 4,
			minAttack: 14,
			maxAttack: 90,
		}
	},
	{
		id: 'item_pipixiangjiaohou', name: '皮皮香蕉猴', basePrice: 0, maxWeight: 2.1, growthSpeed: 1,
		categories: ['cat_attack'], tagGroups: ['group_basic'], fillColor: '#f97316', priority: 1,
		story: { body: '投掷回旋镖。回旋镖会在相邻敌方间弹跳。造成总计3000000点伤害解锁' },
		combat: {
		    minWeight: 1,
			baseWeight: 1.5,
			baseAttack: 18,
			baseCooldown: 4,
			minCooldown: 3.2666667,
			maxCooldown: 4.88,
			weightFit: 'max',
			attackType: 'range',
			rangeRadius: 16,
			minAttack: 7,
			maxAttack: 42,
		}
	},
	{
		id: 'item_yaoyaofengling', name: '摇摇风铃', basePrice: 0, maxWeight: 1.68, growthSpeed: 1,
		categories: ['cat_attack'], tagGroups: ['group_basic'], fillColor: '#f97316', priority: 1,
		story: { body: '发射音符子弹。伤害值为最大生命值百分比。参与90次防御或领取防御奖励解锁' },
		combat: {
		    minWeight: 0.8,
			baseWeight: 1.2,
			baseAttack: 11,
			baseCooldown: 4,
			minCooldown: 3.34416,
			maxCooldown: 4.787008,
			weightFit: 'min',
			attackType: 'single',
			rangeRadius: 13.5,
			minAttack: 4,
			maxAttack: 26,
		}
	},
	{
		id: 'item_zhamaopupu', name: '炸毛蒲蒲', basePrice: 0, maxWeight: 1.47, growthSpeed: 1,
		categories: ['cat_attack'], tagGroups: ['group_basic'], fillColor: '#f97316', priority: 1,
		story: { body: '收获触发爆炸。参与10次防御或领取防御奖励解锁' },
		combat: {
		    minWeight: 0.7,
			baseWeight: 1.05,
			baseAttack: 600,
			baseCooldown: -666,
			weightFit: 'max',
			attackType: 'range',
			rangeRadius: 12.5,
			minAttack: 218,
			maxAttack: 1391,
		}
	},
	{
		id: 'item_youyameimei', name: '优雅玫玫', basePrice: 0, maxWeight: 1.89, growthSpeed: 1,
		categories: ['cat_attack'], tagGroups: ['group_basic'], fillColor: '#f97316', priority: 1,
		story: { body: '使用藤蔓抽打前方敌人。面对面种植可形成绊索。在奇趣种子机参与90次抽奖解锁' },
		combat: {
		    minWeight: 0.9,
			baseWeight: 1.35,
			baseAttack: 45,
			baseCooldown: 5,
			minCooldown: 4.2083333,
			maxCooldown: 5.95,
			weightFit: 'max',
			attackType: 'single',
			rangeRadius: 8,
			minAttack: 16,
			maxAttack: 104,
		}
	},
	{
		id: 'item_mimihongzhang', name: '蜜蜜红掌', basePrice: 0, maxWeight: 1.68, growthSpeed: -404,
		categories: ['cat_attack'], tagGroups: ['group_basic'], fillColor: '#f97316', priority: 1,
		story: { body: '给范围内一株作物提供攻击力&速度加成。击败2次魔鬼蛋解锁' },
		combat: {
		    minWeight: 0.8,
			baseWeight: 1.2,
			baseAttack: 1,
			baseCooldown: 9,
			minCooldown: 8.25,
			maxCooldown: 9.9,
			weightFit: 'min',
			attackType: 'single',
			rangeRadius: 6,
		}
	},
];

// 分类数据
// star(可缺省): true = 该分类附加到悬浮栏"星标"页展示 (排在收藏作物之后, 各自独立分区, 不与收藏作物合并);
//   缺省/false = 不在星标页出现。星标页没有搜索框与排序按钮, 分区内按默认顺序(优先级)排列。
const categories = [
	{ id: 'cat_putong', name: '经济作物' },
	{ id: 'cat_attack', name: '攻击作物' },
	{ id: 'cat_guowang', name: '第4届果王争霸赛第1轮 ---- 提交于1月3日(周日)18:00截止', star: true },
	{ id: 'cat_guowang_yuce', name: '第4届果王预测作物', star: true },
];

itemsData.push(...battleItemsData);
