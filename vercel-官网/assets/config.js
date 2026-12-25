/* Nova 站点接入配置
 * ------------------------------------------------------------------
 * 默认留空 = 演示模式（try.html 用内置示例回复，不需要任何后端）。
 * 想连真实 Nova 模型，把 NOVA_API_BASE 填成你的服务地址即可：
 *   本机：   "http://127.0.0.1:8765"        （NovaCore.exe 运行时）
 *   云端：   "https://nova.example.com"     （部署版服务地址）
 * 服务需要暴露 OpenAI 兼容接口：POST {BASE}/v1/chat/completions
 * 若服务设置了访问口令，把它填到 NOVA_API_KEY。
 */
window.NOVA_API_BASE = "";
window.NOVA_API_KEY = "";
window.NOVA_MODEL = "Nova-4B";
