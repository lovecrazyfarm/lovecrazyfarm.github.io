const modals = {
	changelog: { 
		title: '更新日志', 
		lines: [
		    '2027.01.02',
		    '• 经济作物的计算页输入后点击"查看"，有达到对应重量是否必须巨大化(如同基础突变一出生就决定了)和洒水器使用的参考信息了。',
		    '• 主题『Y2K』调整：移除顶部的游戏机和MP3样式，计算页突变选取也有高亮(不开启"减少动态效果")。',
		    '<br>',

		    '2027.01.01',
		    '• 计算页[近期]调整：添加【闪闪流星】，移除【火烧云】，此外调整了【闪闪流星】的位置。嗯，元旦快乐！',
		    '<br>',

		    '2026.12.31',
		    '• 放大了作物列表的图片，卡片更大更清楚。',
		    '<br>',

		    '2026.12.29',
		    '• 突变+1:【闪闪流星】。',
		    '• 新增主题『Y2K』：未来曾在这里短暂开机。',
		    '• 主题名『雪花飘飘：圣蛋』 -> 『圣蛋礼物卡』。',
		    '• 新增"黑夜模式"、"减少动态效果"开关。',
		    '• 性能优化: 使用了高性能动画属性。',
		    '• 更新果王争霸赛。',
		    '<br>',

		    '2026.12.27',
		    '• 继续优化页面显示效果。迄今为止，这大概是同类工具里的天花板了。',
		    '<br>',

		    '2026.12.26',
		    '• 版本按钮改为底部悬浮Bar。',
		    '• 分享计算的链接变短了，以前发出去的旧版链接仍然能打开。',
		    '• 优化了『雪花飘飘：圣蛋』主题的体验问题。祝蛋仔们都能刷出漂亮果王。',
		    '• 修复了若干已知问题。',
		    '<br>',

		    '2026.12.25',
		    '• 新增主题『雪花飘飘：圣蛋』。切回经典主题在左上的侧边菜单内。',
		    '• 价格变化时有飘字了。',
		    '• 继续优化页面显示效果。',
		    '<br>',

		    '2026.12.24',
		    '• 新增[第4届果王预测作物]版本，如果没有，请清理浏览器缓存后重新访问。(预测内容仅供参考，不代表新版本的实际更新内容)',
		    '• 修复了若干已知问题。',
		    '• 优化了页面显示效果。',
		    '<br>',

		    '2026.12.14',
		    '• 改动了攻击作物的评级: 从6个评级改为3个评级，同时新增攻击数轴，更便于判断是收是锁。',
		    '• [攻击作物]的"范围"移到了作物介绍，点击作物名称可见。',
		    '• 优化了计算页的交互体验，返回键移到卡片右下方的向下箭头按钮。',
		    '• 优化了页面显示效果。',
		    '• 未来: 攻击作物的数值计算预计在本月20日前得到校准。',
		    '<br>',

		    '2026.12.13',
		    '• 优化了计算页的交互体验。',
		    '• 优化了页面显示效果。',
		    '<br>',

		    '2026.12.02',
		    '• 新增"琥珀"和"橙钻"勾选框，给还没解锁或重置了这两个科技的蛋仔们使用。(上晚了很抱歉，我才知道科技还能重置)',
		    '• 优化了页面显示效果。',
		    '<br>',

		    '2026.11.30',
		    '• 作物排序新增“价值↓+”模式，把带专属突变的作物也算进排序。',
		    '• 新增"分享计算"和突变"清空"/"恢复上次"，算好发个链接，选乱了一键找回。',
		    '<br>',

		    '2026.11.29',
		    '• 作物+1:【枫树】',
		    '• 新增[访问方式]。',
		    '• 新增[鸣谢与开源许可]。',
		    '• 更新[免责声明]，把其中的参考链接移至[鸣谢与开源许可]。',
		    '• 优化了手机端的价格显示。',
		    '<br>',

		    '2026.11.28',
		    '• 突变+1:【火烧云】',
		    '• 点突变有反馈了，会闪一下亮边，点了哪个一目了然。',
		    '• 移除了[趋势]占位符，感觉是用处不大的功能。',
		    '• 继续优化页面布局。',
		    '<br>',

			'2026.11.24',
			'• 经济作物新增高价优先功能，以最大重量且0个突变(也不包含专属突变)的价格从高到低排序。',
			'• 移除了红点提醒、旧版浮动(置顶)价格卡片。',
			'• 优化了页面布局。',
			'• 攻击作物评价更新。',
			'<br>',

			'2026.11.23',
			'• 果王参赛可以查看国榜历史了。',
			'• 攻击作物评价更新。',
			'<br>',

			'2026.11.22',
			'• 攻击作物新增突变说明',
			'• 优化了计算页的显示效果',
			'• 由于缺乏公开数据，因此删除了[输出推演]功能',
			'<br>',

			'2026.11.17',
			'• 完善【优雅玫玫】计算功能。',
			'<br>',

			'2026.11.10',
			'• 攻击作物有了参考评级。',
			'<br>',

			'2026.11.08',
			'• 完善部分攻击作物计算功能。',
			'<br>',

			'2026.11.07',
			'• (施工中) 新增[攻击作物]：攻击作物拥有作战属性（攻击、范围、冷却）',
			'• (施工中) 新增[战斗突变]（仅攻击作物）：带 ⚔ 标记的突变会额外增加攻击作物的攻击或冷却效果。',
			'• (施工中) 新增[输出推演]（仅攻击作物）：在攻击作物计算页底部，可进入战场模拟。支持 4x8 的上下双网格与中间路径布局。',
			'• [输出推演]数据仅保存在你自己的浏览器本地，换设备或清缓存后需要重新布局。',
			'• 普通作物计算页左上角新增「果王参赛 X 次」显示。',
			'• 接入百度统计，用于了解页面访问情况（仅匿名数据）。',
			'<br>',

			'2026.11.06',
			'• 新增[星标作物]：在作物计算页右上角点★，即可把当前作物加入星标；回到作物选择页时，顶部会多出一栏「星标作物」，常用作物一点直达。',
			'• 星标数据仅保存在你自己的浏览器本地，换设备或清缓存后需要重新星标。',
			'<br>',

			'2026.11.05',
			'• 新增[原创性声明]。声明说明了本工具的开发背景、数据来源与实现方式，回应了近期关于与某收费工具相似性的质疑。需要说明的是：质疑针对的是工具本身，与使用者无关——用这个工具，不代表你认同任何抄袭，也不该因此被扣帽子。',
			'<br>',
			'2026.11.02',
			'• 作物+1:【迷路的疯象南瓜】',
			'• 更新免责声明',
			'<br>',
			'2026.11.01',
			'• 作物+1:【沉静的疯象南瓜】',
			'<br>',
			'2026.10.31',
			'• 现在有[不烧心的提醒群]了。可以根据需要加入相应的提醒群，不烧心，少疏漏。',
			'<br>',
			'2026.10.30',
			'• 突变+1:【幽幽南瓜】',
			'<br>',
			'2026.10.29',
			'• 作物+5:【雪莲】、【银杏】、【藏红花】、【灵芝】、【芒果】',
			'• 突变+1:【花雨】',
			'<br>',
			'2026.10.28',
			'• 更新免责声明',
			'<br>',
			'2026.10.27',
			'• 作物+1: 【听歌的柿黛拉】',
			'• 现在有了[作物搜索]，还有[计算历史]',
			'• [计算历史]数据仅保存在你自己的浏览器本地，换设备或清缓存后数据清空',
			'<br>',
			'2026.10.26',
			'• 作物有图了',
			'<br>',
			'2026.09.24',
			'• 作物+1: 【秋水仙】',
			'<br>',
			'2026.09.03',
			'• [一键优选]，[活动突变]，以及部分功能优化 ("awa"提供的想法)',
			'<br>',
			'2026.08.31',
			'• 移动端有了置顶的价格卡片 ("Alex"提供的想法)',
			'• 去掉多余的"开源 · 免费 · 易用"副标题, 但这六个字还会贯彻到每一个版本的迭代中',
			'<br>',
			'2026.08.12',
			'• 作物+2:【铃兰幽幽】、【跳舞的柿黛拉】',
			'<br>',
			'2026.07.23',
			'• 更新果王争霸赛',
			'<br>',
			'2026.07.01',
			'• 作物+5:【蓝莓】、【花生】、【柚子】、【菠菜】、【马蹄莲】', 
			'<br>',
			'2026.06.18',
			'• 突变+1:【彩尘】',
			'<br>',
			'2026.06.01',
			'• 突变+1:【橙钻】',
			'• 作物+1:【火龙狗】',
			'<br>',
			'2026.05.31',
			'• 突变+3:【异彩】、【幻彩】、【琥珀】',
			'• 作物+3:【龙眼】、【柿子】、【芦荟】',
			'<br>',
			'2026.05.29',
			'• 更新免责声明',
			'<br>',
			'2026.05.26',
			'• 更新免责声明',
			'<br>',
			'2026.05.05',
			'• 作物+1:【月蟾蜍】',
			'<br>',
			'2026.05.01',
			'• 突变+1:【故障】',
			'<br>',
			'2026.04.30',
			'• 调整页面布局',
			'<br>',
			'2026.04.29',
			'• 更新免责声明',
			'<br>',
			'2026.04.10',
			'• 突变+6:【金币】、【血月】、【幽魂】、【惊魂夜】、【极光】、【星环】',
			'<br>',
			'2026.04.06',
			'• 作物+1:【彼岸花】',
			'• 更新果王争霸赛',
			'<br>',
			'2026.04.05',
			'• 突变+1:【哈基咪】',
			'<br>',
			'2026.03.30',
			'• 更新果王争霸赛',
			'<br>',
			'2026.03.29',
			'• 完善月兔、红包果、月影梅的计算功能',
			'• 更新免责声明',
		],
		get content(){ return this.lines.join('<br>'); }
	},
	disclaimer: {
		title: '免责声明', 
		lines: [
			'【工具性质】',
			'• 本工具为个人爱好者开发的辅助工具，与网易游戏《蛋仔派对》官方无任何关联、授权或认可。',
			'• 本工具完全免费，不用于任何商业目的。',
			'<br>',
			'【知识产权与素材声明】',
			'• 本工具名称及工具内使用的“蛋仔派对”游戏名称、游戏内道具名称、游戏内相关图像、界面设计、视觉元素等游戏相关素材，其知识产权（包括但不限于著作权、商标权）均归属网易游戏《蛋仔派对》官方或其权利人所有。',
			'• 上述素材仅用于帮助用户更直观地识别游戏内元素，属于非商业性的合理使用，本工具不主张任何权利。',
			'• 如权利人认为使用方式不妥，请联系反馈，开发者将在收到通知后及时处理（包括但不限于修改、替换或删除相关素材）。',
			'<br>',
			'【数据与计算依据】',
			'• 本工具基于公开游戏机制与社区平台公开内容（参考链接见“鸣谢与开源许可”）进行整理、计算与适配调整。如您是相关内容的权利人，认为使用不妥，请联系反馈。',
			'• 计算结果不保证与游戏内实际效果完全一致。游戏版本更新、隐藏机制等因素可能导致偏差，请以游戏内实际表现为准。',
			'<br>',
			'【外部链接与第三方服务】',
			'• 本工具包含指向第三方平台或外部网站的超链接（如开源代码托管地址、参考资料链接等），以及用于反馈或交流的第三方联系方式（如电子邮箱、社交账号等）。',
			'• 页面内的“赞赏”功能若跳转至第三方支付平台，该过程由相应平台提供服务。开发者无法控制且不承担第三方平台的隐私政策、安全性或服务体验相关的责任。',
			'• 用户访问第三方平台或使用第三方服务时，应遵守相应平台的服务条款与隐私政策。',
			'<br>',
			'【赞赏说明】',
			'• 本工具所有功能完全免费。页面内的“支持一下”或“赞赏”入口，是出于用户自愿原则的感谢渠道，绝非为使用本工具而必须支付的费用。',
			'• 任何赞赏行为均视为用户对开发者个人努力的认可与鼓励，不代表购买任何服务、特权或对计算准确性的承诺。',
			'• 未成年人请在监护人知情并同意的情况下进行相关操作。',
			'<br>',
			'【服务与责任】',
			'• 本工具按“现状”提供，不对准确性、完整性、及时性作任何保证。',
			'• 本工具不承诺永久可用，开发者保留随时修改、暂停或终止服务的权利。',
			'• 本工具无需注册登录，不收集、不使用任何可识别个人身份的信息。页面访问统计使用百度统计，仅收集匿名浏览数据（如页面访问量、来源、设备类型等），用于了解工具使用情况。',
			'• 在法律允许的最大范围内，开发者不对因使用或无法使用本工具所导致的任何直接或间接损失（包括但不限于交易损失、道具价值误判、数据丢失等）承担责任。',
			'<br>',
			'【用户同意】',
			'• 使用本工具即视为您已阅读、理解并同意本声明的全部内容。',
			'<br>',
			'（本声明最后更新：2026年11月29日）',
		],
		get content() { return this.lines.join('<br>'); }
	},
	originality: {
		title: '原创性声明',
		lines: [
			'【关于本工具的来源与独立开发说明】',
			'• 本人系本工具的作者。近期有人就本工具与某收费工具（下称 FT）的相似性提出质疑，认为本人存在抄袭行为。针对上述质疑，现就本工具的开发背景、数据来源、实现方式与设计情况作出如下原创性声明。',
			'<br>',
			'【一、开发动机：需求在先，雏形在先，FT 只是把免费方案变成了收费方案】',
			'• 这个计算器的需求，在 FT 出现之前就有了。社区里早就有免费的同类工具，只是做得比较简陋——功能不全、界面糙、算得不够准，但雏形是实实在在存在的。玩家要算价格，这事不新鲜；有人做免费计算器，也不新鲜。',
			'• 后来“果王争霸赛”活动把计算需求顶了上来，我去用 FT，发现它收费了。免费方案要么没了、要么太简陋不够用，我就自己动手做了一个免费开源的本工具。本工具的起点不是“FT 做得好，我照着做一个”，而是“这东西本来就该免费、本来就有雏形，我把它做完整了”。',
			'• 替代和抄袭是两回事。替代说的是“市场位置”，抄袭说的是“实现来源”。我承认前者，否认后者。',
			'• 本工具的代码由本人设计、借助 AI 辅助生成，并逐行审核、测试与调整，最终实现由本人负责。数据来自社区公开分享与游戏面板，并经 debug 工具逐项校准；相关参考链接见免责声明。位置上我确实是替代品，实现上我确实是独立开发，这两句话可以同时成立。',
			'<br>',
			'【二、数据来源：由游戏内作物面板反推，来源可查】',
			'• 从游戏内作物面板上的产出反推出基础价格数据，本身就是件很简单的事——种下去、收上来、算一算，规律就出来了，不是什么黑箱机密。',
			'• 本工具初期使用的数据，部分来自网络社区的公开分享（并非全部由本人独立推算），相关来源见免责声明所列参考链接；后续版本中，本人通过 debug 调试工具与面板数据逐项校准、逐步替换与完善。这一过程与 FT 无关，所取用的均为社区公开内容。',
			'• （一）作物价格的计算公式：',
			'  价格 = 基础价格 × 当前重量^1.5 × 基础突变系数 × 专属突变系数 × (1 + 常规突变系数和)。',
			'• 关于公式中参数的来源，需补充说明：基础价格与各类突变系数，游戏面板与 FT 均不直接展示，二者都只能由面板数据反推得到。区别在于：突变系数是确定值，可以精确反推；基础价格则受价格取整等因素影响，没有哪一个工具能保证在全重量区间内都计算准确，本工具同样如此，因此对基础价格只能采取逼近的方式。',
			'• 也就是说，这两类参数在任何一方那里都不存在一个“摆在界面上供人抄走”的数值——要得到它们，只能从面板上的价格、重量、各类突变系数逐步反推。突变系数能推准，是方法到位；基础价格只能逼近，是取整规则与全重量区间共同造成的客观限制，二者都与“从 FT 抄数据”无关。',
			'• （二）最大重量的反推：',
			'  最大重量 = 当前重量 ÷ 当前占比',
			'  当前重量在作物面板上直接可见，当前占比可通过背包筛选或游戏内会员功能获得，两者相除即得最大重量。',
			'• （三）生长速度参数的测定：',
			'  对游戏内作物生长 +1% 的过程进行录屏，统计该 1% 进度实际经过的秒数；为减少误差，可将录屏逐帧拆分，按帧时间戳计算得到更精确的秒数。据此换算：',
			'  生长速度参数 = 100 × (+1% 进度所需秒数) ÷ 当前重量',
			'  其中“当前重量”为测量时的作物成熟后面板上显示的当前重量。该过程仅依赖游戏内录屏与面板数值。录屏与逐帧拆分属于公开、通用的常规测量方法，任何人可用相同方法自行复现验证。',
			'• 上述公式、各项系数以及最大重量、生长速度的推算方式，在网络社区中均有免费分享，来源广泛、可查可核。本工具的核心数据和算法来自社区公开或免费分享的内容加上我自己的推导，没有复制、反编译、扒取 FT 的任何代码、数据或内部实现。免责声明和文档里，我参考过的公开资料和链接都列出来了。',
			'<br>',
			'【三、开源、闭源与使用门槛：透明度不对称，且对方数据不及游戏面板】',
			'• 本工具是开源的，代码和数据逻辑都摆在明面上，任何人都能审查、能复现——一个敢把实现全部公开的人，图什么去抄一个闭源工具？反过来，FT 是闭源的，它的数据从哪来、怎么算的，外人无从核对。',
			'• 更关键的是数据本身：不管它的数据是自行整理还是另有来源，它闭源、不可查的数据，质量上反而还不如游戏内作物面板上的原始数据。论“数据来源的权威性”，游戏面板才是源头，FT 只是二手甚至三手。真要论谁参考谁，逻辑上也是“从面板推数据”的一方向来更硬气，而不是反过来。',
			'• 还有一层透明度差异：基础价格、各类突变系数这些关键参数，游戏面板与 FT 均不展示，只能靠反推得到。FT 既闭源又不展示参数，它的数据究竟如何得出，外人既看不到代码，也看不到参数依据，无从核对；本工具则不同——代码开源，参数的推算方法在本声明中写明，可被任何人按同样方法复现验证。',
			'• 换句话说，论“可核查程度”，本工具把方法和数据都摆了出来，FT 则把代码和参数都收了起来。真要比对数据，本工具随时可以摊开算给你看，而它连参数是什么都不展示——这样的比对，起点并不对等。',
			'• 本工具最初也参考过他人的公开分享，并非凭空而来。本工具一开始就以 MIT 协议开源发布，发布后也承蒙一些开发者在它基础上继续做东西——其中有的只用到了数据，有的数据和视觉元素都一并沿用。按 MIT 协议，这些都是被允许的正常使用。学习和抄袭是两回事，使用和照搬也是两回事。',
			'• 还有一点，值得每个用工具的人想一想：FT 免费额度实在少得可怜；用它还得先注册登录、交手机号或邮箱。你的手机号或邮箱一旦交出去，进了谁的库、留多久、会不会被拿去打骚扰电话发广告邮件，你既看不到、也管不了——尽管拿到你手机号或邮箱的人，几乎个个都口口声声说会严格保密、绝不外泄。本工具不注册、不登录、不要手机号、不要邮箱；计算历史等数据只存在你自己的设备上，不上传、不联网收集——不是我们高尚，是压根不需要往外拿。你的手机号或邮箱，为什么要给一个只是帮你算价钱的工具？',
			'<br>',
			'【四、界面与功能：趋同是功能决定的，差异见取舍】',
			'• 本工具的界面就是一个作物价格计算器，功能单一、布局简单；核心计算功能也和 FT 接近。但这不是抄——计算器这类工具，输入条件、算出结果，界面和功能本来就难做出大差异，你让谁来画、谁来做，都差不太多。',
			'• 我承认开发初期参考过同类工具的常见布局思路，但界面元素、代码、交互都是自己写的。功能相同导致界面趋同，这叫“计算器都长得像计算器”，不叫抄袭。',
			'• 区别也并非没有：突变选取更顺手——同类别突变顺序跟游戏内几乎一致、不拆多余类别，还带一键优选。这些是 FT 没有的，是本工具自己加的。',
			'• 本工具功能数量比 FT 少很多。但本工具已经存在很长时间，也一直在迭代——做了这么久、改了这么多，差距依然存在，这恰恰说明它不是照搬：真要照着抄，不至于这么久还抄不齐。它是个长期独立做下来、仍在继续改进的工具，不是谁的复制品。',
			'<br>',
			'【五、素材来源：与 FT 同源，均取自游戏官方】',
			'• 本工具内使用的游戏相关素材（游戏名称、游戏内道具名称、游戏内图像、界面视觉元素等），与 FT 所使用的同类素材，来源相同——均来自游戏官方公开渠道。素材相似，是因为我们取自同一个官方来源，而不是因为本工具复制了 FT 的素材。真要论素材的“原始出处”，官方才是源头，本工具和 FT 都只是使用方。',
			'• 本工具对上述素材仅作非商业性识别用途，不主张任何权利；如官方或权利人认为使用方式不妥，本工具将按免责声明所述及时处理。',
			'<br>',
			'【六、我的态度】',
			'• 尽管我有一台能联网的老台式电脑（破归破，查开放资料、跑个 Agent 还转得动）、攻读过小学二年级数学系（加减乘除是那时候学的，反推参数够用了；指数和百分比是后来的内容，我用的是现成公式，照代数字就行）、修过语言学（分得清“像”和“抄”：像是一回事，抄是另一回事）、翻过几页历史（一款开源软件替代一款收费软件，这在软件史上天天发生）、旁听过不到1天法学（知道举证责任在主张的一方：说人抄袭，宜先就具体的代码、数据或界面依据作出说明），但我仍然不明白：为什么“像”能直接等于“抄”，为什么公开的数字用加减乘除算一遍叫“抄数据”，为什么先开口的人就自动有理？',
			'• 可能是我学得还不够。所以真诚请教：既然说我抄，能不能指出抄了哪一行、哪一个数、哪一处？指得出来，我认；指不出来，那真没招了 (这事闹的)。',
			'<br>',
			'【声明人】',
			'• 本工具开发者',
			'• 日期：2026年11月5日',
			'<br>',
			'【日期说明】',
			'• 本日期指本声明首次发布之日，不因后续版本新增功能、界面调整或内容更新而变更；后续功能以实际发布版本、代码提交记录或更新日志为准。',
		],
		get content() { return this.lines.join('<br>'); }
	},

	creditsAndLicenses: {
	    title: '鸣谢与开源许可',
	    lines: [
	        '【鸣谢】',
			'1. https://www.bilibili.com/opus/1170360012470484992',
			' (工具最初的计算公式和部分作物数据的来源)',
			'2. 抖音 tonggui56701',
			' (后续部分作物若干数据的来源，如最大重量)',
			'3. 感谢各位蛋仔使用、分享本工具，也感谢大家赞赏作者！祝各位都能刷出漂亮果王。',
			'<br>',
			
			'【开源许可】',
			'本工具采用 MIT 许可证。',
			'https://github.com/lovecrazyfarm/lovecrazyfarm.github.io',
			'本工具使用了以下第三方开源软件，其许可条款一并列于下方。<br>',

            '1. Alpine.js',
`MIT License
<br>
Copyright © 2019-2021 Caleb Porzio and contributors
<br>
Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:
<br>
The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
<br>
THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
<br>`,

			'2. Tailwind CSS',
`MIT License
<br>
Copyright (c) Tailwind Labs, Inc.
<br>
Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:
<br>
The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
<br>
THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
<br>`,

		],
			
		get content() { return this.lines.join('<br>'); }
	},

	contact: {
		title: '联系作者',
		content: '微信: lovecrazyfarm<br>邮箱: lovecrazyfarm@163.com<br><div style="text-align: center;"><img src="img/contact_wx.jpg"alt="微信" style="max-width: 100%; height: auto; border-radius: 8px; margin-bottom: 12px;"></div>',
		},
	support: {
		title: '支持一下 (微信赞赏)',
		content: '<div style="text-align: center;"><img src="img/support.jpg" alt="支持作者" style="max-width: 100%; height: auto; border-radius: 12px;"></div>',
	},
	reminder: {
		title: '提醒群 (QQ群, 8:00-23:59提醒)',
		content: `秒进，禁言，自动化 (扫描小组件)。<br>------------------ 注意 ------------------<br>存在种子疏漏：由于小组件的种子只显示最贵的一个，因此若同一轮中同时出现蟠桃和大王菊，则忽略大王菊。<br>------------------------------------------
		<br><br>当种子有
			<span style="display:inline-flex; align-items:center; gap:4px; vertical-align:middle;">
				<img src="img/misc/xuelian.png" alt="" style="max-width:20%; height:auto; border-radius:12px;">
				<img src="img/misc/pantao.png" alt="" style="max-width:20%; height:auto; border-radius:12px;">
			</span>
		<br>或道具有
			<span style="display:inline-flex; align-items:center; gap:4px; vertical-align:middle;">
				<img src="img/misc/jinsa.png" alt="" style="max-width:20%; height:auto; border-radius:12px;">
			</span>
		<br>或天气有
			<span style="display:inline-flex; align-items:center; gap:4px; vertical-align:middle;">
				<img src="img/misc/nihong.png" alt="" style="max-width:15%; height:auto; border-radius:12px;">
				<img src="img/misc/liuxingyu.png" alt="" style="max-width:15%; height:auto; border-radius:12px;">
				<img src="img/misc/rishi.png" alt="" style="max-width:15%; height:auto; border-radius:12px;">
				<img src="img/misc/yinghuayu.png" alt="" style="max-width:15%; height:auto; border-radius:12px;">
				<img src="img/misc/taiyangyaoban.png" alt="" style="max-width:15%; height:auto; border-radius:12px;">
			</span>
			时，群 939466297 内有提醒消息。<br>------------------------------------------
		<br><br>当种子有
			<span style="display:inline-flex; align-items:center; gap:4px; vertical-align:middle;">
				<img src="img/misc/dawangju.png" alt="" style="max-width:20%; height:auto; border-radius:12px;">
				<img src="img/misc/yueyingmei.png" alt="" style="max-width:20%; height:auto; border-radius:12px;">
				<img src="img/misc/songshu.png" alt="" style="max-width:20%; height:auto; border-radius:12px;">
				<img src="img/misc/xiangrikui.png" alt="" style="max-width:20%; height:auto; border-radius:12px;">
			</span>
		<br>
		    <span style="display:inline-flex; align-items:center; gap:4px; vertical-align:middle;">
		        <img src="img/misc/zanghonghua.png" alt="" style="max-width:20%; height:auto; border-radius:12px;">
                <img src="img/misc/lingzhi.png" alt="" style="max-width:20%; height:auto; border-radius:12px;">
                <img src="img/misc/caomei.png" alt="" style="max-width:20%; height:auto; border-radius:12px;">
		    </span>
		<br>或天气有
			<span style="display:inline-flex; align-items:center; gap:4px; vertical-align:middle;">
				<img src="img/misc/caihong.png" alt="" style="max-width:15%; height:auto; border-radius:12px;">
				<img src="img/misc/yingguang.png" alt="" style="max-width:15%; height:auto; border-radius:12px;">
				<img src="img/misc/anwu.png" alt="" style="max-width:15%; height:auto; border-radius:12px;">
				<img src="img/misc/shachenbao.png" alt="" style="max-width:15%; height:auto; border-radius:12px;">
			</span>
			时，群 104732228 内有提醒消息。<br><br>
		`,
	},

	accessWays: {
	    title: '访问方式',
	    content: `除了通过浏览器搜索或直接访问外，您还可以从QQ和微信访问本工具：
            <br>&nbsp; 在QQ或微信中向联系人列表里的自己发送 fknc666.cn，点击即可访问；也可收藏后访问。
            <div style="text-align: center;"><img src="img/access_qq_wx.jpg" alt="支持作者" style="max-width: 100%; height: auto; border-radius: 12px;"></div>
	    `,
	},
	
};
