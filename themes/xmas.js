/* ==================== 【节日主题背景 · 圣蛋】脚本 ====================
   由 index.html 以 <script src> 引入 (排在页面的主题管理器 SiteThemes 之后), 与 themes/xmas.css 配对。
   启用本主题 = 给 <html> 挂主题类 theme-xmas (样式生效) + 把 Tailwind 的 indigo / blue 调色板换成圣诞松绿系 + 生成飘雪; 停用 = 全部还原。
   · 是否默认主题: 不在这里, 改 index.html 里的 SITE_DEFAULT_THEME
   · 新增别的主题: 复制本文件与 xmas.css 各一份改名, 改 THEME_ID / THEME_CLASS / 配色与装饰图形, 再在 index.html 的主题引用区照抄两行
   · 改过本文件后, 把 index.html 里引用的 ?v= 版本号加一, 避免老访客的浏览器沿用缓存里的旧文件 */
(function () {
	var THEME_ID = '雪落松绿：圣蛋礼物卡';     // ← 主题 id: 左侧菜单"切换主题"下拉里显示的名字, 访客的选择按它保存
	var THEME_CLASS = 'theme-xmas';    // ← 启用时挂到 <html> 上的主题类, 与 xmas.css 里的选择器对应
	if (!window.SiteThemes) return;    // 页面的主题管理器不存在时不启用

	// ---- 主题色: 把 Tailwind 的 indigo / blue 调色板改写为圣诞松绿系 (由管理器在启停时并入/还原) ----
	// ◆ 调色板速查 (数字越大越深)。全站文字主要用 500(浅) 600(中) 700(深) 三档, 背景用 50-200, 高亮底用 500/600:
	//   50  极浅底  #effaf4   (浅色面板/输入框底)
	//   100 浅底    #d7f3e6   (悬停底/描边浅)
	//   200 描边浅  #b2e7d1   (卡片描边/数轴线)
	//   300 描边中  #84d8ba   (输入框边/勾选框边)
	//   400 点缀亮  #4fc39d   (较少使用)
	//   500 文字浅/按钮亮  #0e7d5f  (子标题/图标/提示字, 白底对比度≈5.0)
	//   600 文字中/按钮底  #0a6b52  (主文字/按钮底, 白底对比度≈6.4, 上放白字≈6.5)
	//   700 文字深  #08503d  (加粗正文/卡片数值, 白底对比度≈9.3)
	//   800 深底    #11574a
	//   900 最深    #134a40
	// 调节方法: 文字觉得刺眼→把 500/600/700 的十六进制值再往深调(数值更大);
	//           觉得灰暗→往浅调。各档之间保持明显的深浅差即可, 不必拘泥于现在的梯度。
	var PALETTE = { 50: '#effaf4', 100: '#d7f3e6', 200: '#b2e7d1', 300: '#84d8ba', 400: '#4fc39d', 500: '#0e7d5f', 600: '#0a6b52', 700: '#08503d', 800: '#11574a', 900: '#134a40' };

	// ---- 飘雪 ----
	var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	// 页面的显示偏好助手 (页首 FarmMotion) 存在时读它的实时值 (含左侧菜单"减少动态效果"的手动开关), 否则按系统偏好
	var reduceOn = function () { return window.FarmMotion ? FarmMotion.reduce : reducedMotion; };
	var rnd = function (a, b) { return a + Math.random() * (b - a); };
	var set = function (node, name, value) { node.style.setProperty(name, value); };
	var snowOn = false;

	// 在标题区/备案区现有的流星装饰层里生成飘雪与闪烁星星 (全部带 data-xmas 标记, 重建或停用时清掉)
	var build = function (host, snowStep, starCount) {
		if (!host) return;
		var layer = host.firstElementChild;
		if (!layer) return;
		var old = layer.querySelectorAll('[data-xmas]');
		for (var k = old.length - 1; k >= 0; k--) { if (old[k].parentNode) old[k].parentNode.removeChild(old[k]); }
		var width = host.clientWidth || 300;
		var height = (host.offsetHeight || 50) + 18;
		var count = Math.max(10, Math.round(width / snowStep));
		for (var i = 0; i < count; i++) {
			var crystal = Math.random() < 0.14;
			var size = crystal ? rnd(7, 12) : rnd(1.6, 4.6);
			var dur = crystal ? rnd(13, 22) : rnd(5.5, 13);
			var flake = document.createElement('span');
			flake.className = crystal ? 'xf xc' : 'xf';
			flake.setAttribute('data-xmas', '');
			set(flake, '--x', rnd(-2, 100).toFixed(1) + '%');
			set(flake, '--s', size.toFixed(1) + 'px');
			set(flake, '--d', dur.toFixed(1) + 's');
			set(flake, '--dl', (-rnd(0, dur)).toFixed(1) + 's');       // 负延迟: 一启用就有雪花在半空
			set(flake, '--o', (crystal ? rnd(0.45, 0.8) : rnd(0.35, 0.95)).toFixed(2));
			set(flake, '--g', rnd(-22, 22).toFixed(0) + 'px');
			set(flake, '--h', height + 'px');
			var dot = document.createElement('i');
			// 摇摆参数写在雪花自身 (供 .xf 的 xmasSway; 晶片内层的 xmasSpin 自转经继承读取同一组值)
			set(flake, '--dx', rnd(2, 11).toFixed(1) + 'px');
			set(flake, '--sw', rnd(1.6, 3.6).toFixed(1) + 's');
			set(flake, '--sdl', (-rnd(0, 4)).toFixed(1) + 's');
			flake.appendChild(dot);
			layer.appendChild(flake);
		}
		for (var j = 0; j < starCount; j++) {
			var star = document.createElement('div');
			star.className = 'star';
			star.setAttribute('data-xmas', '');
			var ss = rnd(1, 2.4).toFixed(1) + 'px';
			star.style.cssText = 'width:' + ss + ';height:' + ss + ';top:' + rnd(6, 88).toFixed(0) + '%;left:' + rnd(1, 99).toFixed(0) + '%;animation-delay:' + (-rnd(0, 2)).toFixed(2) + 's;';
			layer.appendChild(star);
		}
	};
	// 清掉飘雪与闪烁星星 (主题停用 / 打开"减少动态效果"时)
	var clear = function () {
		var nodes = document.querySelectorAll('[data-xmas]');
		for (var i = nodes.length - 1; i >= 0; i--) { if (nodes[i].parentNode) nodes[i].parentNode.removeChild(nodes[i]); }
	};
	var start = function () {
		if (!snowOn || reduceOn()) return;
		build(document.getElementById('siteHeader'), 16, 10);
		build(document.getElementById('siteFooter'), 22, 5);
	};
	var resizeTimer;
	window.addEventListener('resize', function () {   // 窗口宽度变化 (如手机横竖屏切换) 时按新尺寸重建
		clearTimeout(resizeTimer);
		resizeTimer = setTimeout(start, 250);
	});

	// ---- 向页面的主题管理器登记: palette = 并入 Tailwind 配色的调色板; enter=启用, leave=停用 ----
	SiteThemes.register({
		id: THEME_ID,
		palette: { indigo: PALETTE, blue: PALETTE },
		enter: function () {
			document.documentElement.classList.add(THEME_CLASS);
			snowOn = true;
			if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);   // 页面刚解析到 <head>: 等标题区/备案区出现
			else start();
		},
		leave: function () {
			document.documentElement.classList.remove(THEME_CLASS);
			snowOn = false;
			clear();
		}
	});
	// 页面"减少动态效果"开关 (或系统偏好) 变化: 打开 → 清掉飘雪与星星; 关闭 → 主题启用中则重建
	if (window.FarmMotion) FarmMotion.onChange(function (info) {
		if (!info.reduce) start();
		else { clearTimeout(resizeTimer); clear(); }
	});
})();
