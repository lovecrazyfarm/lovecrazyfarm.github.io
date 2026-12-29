/* ==================== 【复古系统界面 · Y2K】脚本 ====================
   由 index.html 以 <script src> 引入 (排在页面的主题管理器 SiteThemes 之后), 与 themes/y2k.css 配对。
   启用本主题 = 给 <html> 挂主题类 theme-y2k (样式全部在 y2k.css) + 把 Tailwind 的 indigo / blue 调色板换成系统配色; 停用 = 还原。
   · 新增别的主题: 复制本文件与 y2k.css 各一份改名, 改 THEME_ID / THEME_CLASS / 配色, 再在 index.html 的主题引用区照抄两行
   · 改过本文件后, 把 index.html 里引用的 ?v= 版本号加一, 避免老访客的浏览器沿用缓存里的旧文件 */
(function () {
	var THEME_ID = 'Y2K';             // ← 主题 id: 左侧菜单"切换主题"下拉里显示的名字, 访客的选择按它保存
	var THEME_CLASS = 'theme-y2k';    // ← 启用时挂到 <html> 上的主题类, 与 y2k.css 里的选择器对应
	if (!window.SiteThemes) return;   // 页面的主题管理器不存在时不启用

	// ◆ 主题色速查 (indigo / blue 两套调色板整体替换; 数字越大越深):
	//   50  浅底      #c0c0c0  (小按钮/面板的底 → 窗口面灰)
	//   100 悬停底/浅描边 #a8a8a8
	//   200 描边      #808080  (输入框边等)
	//   300 强调      #000080  (分区标题的竖条)
	//   400 弱化文字/装饰  #404040
	//   500 文字浅/按钮底 #000080  (海军蓝: 标题文字/图标/实心按钮底)
	//   600 文字中/按钮底 #000080
	//   700 文字深    #000000  (正文)
	//   800 深底      #000040
	//   900 最深      #000000
	var PALETTE = { 50: '#c0c0c0', 100: '#a8a8a8', 200: '#808080', 300: '#000080', 400: '#404040', 500: '#000080', 600: '#000080', 700: '#000000', 800: '#000040', 900: '#000000' };

	SiteThemes.register({
		id: THEME_ID,
		palette: { indigo: PALETTE, blue: PALETTE },   // 由管理器在启停时并入 Tailwind 配色 / 还原
		enter: function () { document.documentElement.classList.add(THEME_CLASS); },
		leave: function () { document.documentElement.classList.remove(THEME_CLASS); }
	});
})();
