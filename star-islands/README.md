# Livy’s Atlas · 星岛航行

独立静态站。以此目录为根运行 `python3 -m http.server 8080`，访问 http://localhost:8080/ 。依赖与纹理在本站提供，浏览器需要支持 WebGL。

- 发射台可以换装、进入引导旅程、自由探索或直接查看履历与联系方式。点岛上的青色标记进入本章，金色光点保留个人故事。
- 点地面自动驾驶，方向键或 WASD 手动驾驶，拖动环视，滚轮缩放。时间轴切换岛屿，飞行途中可加速。轻量模式降低渲染分辨率、限制帧率并关闭阴影、远岛与碎石。
- 广州选店观察，牛津调整供需，香港比较经营策略，费城模拟政策。前四张卡齐全后可进入 Investment Lab，选择判断并保存第五张卡，再沿回程航线飞回广州。
- 手账保留各次存卡时的假设和品牌快照。探索、语言、装扮和显示偏好保存在本浏览器。手账底部可以重置本地探索进度。重置保留语言、装扮和显示偏好。
- 每章沿用已保存的上游决策，修改后重新计算手账并撤销旧结论。存量店年销售额按广州门店数和牛津单店月收入估算，扩张利润由香港渠道和费城政策决定。所有数据均为虚构示例，不代表真实业绩或投资建议。
- 在项目目录运行 `node tests/models.mjs` 检查五个模型。浏览器测试使用已安装的 Playwright 和 Chrome，启动静态服务后，设置 BASE 为以斜线结尾的站点地址，分别运行 `node tests/journey.cjs d` 和 `node tests/journey.cjs m`。
- 独立英文履历位于 resume.html。牛津乐队使用原合成曲的 AAC 版本。运行 node tests/audio.cjs chromium 测试播放控件。
- 地球与云层纹理来自 [Three.js 行星示例资源](https://github.com/mrdoob/three.js/tree/dev/examples/textures/planets)。
