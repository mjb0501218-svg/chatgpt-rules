# 少问几轮 · ChatGPT & Codex Rules

**[打开 V3.1 规则工作台](https://mjb0501218-svg.github.io/chatgpt-rules/?v=3.1)** · 免登录 · 72 种单条组合 · 手机与电脑

[Open the generator](https://mjb0501218-svg.github.io/chatgpt-rules/?v=3.1) and select English in the language menu for English output.

把常用的回答偏好写一次。适合在手机上直接复制，也可以按场景生成自己的版本。

**先试一次**　复制下方规则，和你的问题一起发送。觉得好用，再放进 ChatGPT 自定义指令。

```text
先给结论，再给我能直接用的结果。简单问题尽量用三句话答完，复杂问题保留关键步骤和依据。沿用我已经给出的条件，不重复提问。只有缺少的信息会改变答案时，才一次问清关键点。可逆的小细节可以说明假设后继续。涉及风险、金额或时效时，保留必要核实和提醒。没验证的内容请明确标注。
```

## 检查你自己的规则

把原文粘贴到编辑框，展开「本地检查」。例如「禁止联网。遇到价格问题必须联网。」会触发提醒。可以合并为「只在需要核实实时价格时联网，查不到就说明原因。」

检查器按中英文关键词提示联网、追问、只读与修改之间的冲突，也会提示重复句和未填写的占位符。不同条件下的指令可能兼容，请自行判断。检查器不会自动改写或上传内容。

**For contributors** · Run `node check-rules.mjs` from the repository root to check 72 presets and 10 diagnostic cases. No package install is needed. Include a minimal example and the expected warning when reporting false positives.

## 按场景加一句

| 场景 | 追加到规则末尾 |
| --- | --- |
| 学习 | 用一个简单例子讲清原理，再出一道同类题，等我作答后纠错。 |
| 写作 | 先给可发送的成稿，保留原意和数字，缺失事实用方括号标出。 |
| 编程 | 给最小可运行修改和验证命令，区分实际运行结果与预期结果。 |
| 选购 | 在预算内先推荐一个方案，说明最大取舍和价格依据。 |
| 长对话 | 当我说“交接”时，只列目标、已确认条件、已完成事项和下一步。 |

**示例**　“帮我写请假消息”容易需要补充信息。可以一次写清“发给店长，周三晚班请假，原因是学校有课，语气自然，60 字以内，不承诺已找到替班。”

## English quick start

```text
Lead with the answer. Keep simple replies to three sentences when practical. For complex tasks, keep essential steps and evidence. Reuse context and group only questions that materially change the result. State minor assumptions and proceed. Preserve important checks and flag uncertainty.
```

## Codex 项目规则

**[打开 Codex 规则库](https://mjb0501218-svg.github.io/chatgpt-rules/?v=3.1#codex)**

先选主场景，再点选附加模块，编辑区会实时合并。每个组合有独立的临时草稿，刷新前请复制或下载。六个模块覆盖仓库通用规范、Bug 修复、代码审查、响应式前端、重构和测试。下载前可编辑，例如补充仓库实际使用的测试命令。

把下载的 AGENTS.md 放进项目根目录。已有文件时请先对比合并。子目录可添加更具体的约定，同一目录的 AGENTS.override.md 优先。详见 [Codex 官方文档](https://developers.openai.com/codex/guides/agents-md/)。

**Example workflow** · Open Codex, select English, check the modules you need, merge and review the text. Download AGENTS.md and integrate it with existing project instructions.

## 自定义生成器

12 个场景 × 3 种回答长度 × 2 种规则语言。可搜索、收藏和编辑，只有收藏编号会保存在当前浏览器。

也可下载 [index.html](index.html) 后用浏览器打开。无需安装、账号或 API 密钥。选择场景、长短和语言后复制结果。页面在本地生成文本，不发起网络请求。GitHub 文件页显示源码，手机上也可以直接复制本页规则。

## 怎样判断有没有帮助

用相同模型在两个新对话里分别测试同一道题，一次加规则，一次不加。比较拿到可用答案前自己发了几条消息，并检查事实和关键条件。见 [测试用例](TESTS.md)。

目标是减少重复追问。字数不是账户额度，规则无法提高上限，也不保证节省次数。独立社区项目，与 OpenAI 无隶属关系。

欢迎通过 [Issues](https://github.com/mjb0501218-svg/chatgpt-rules/issues) 提交去掉隐私的原问题、所选规则和未达到预期的地方。请勿上传真实聊天记录、密钥或个人信息。

[MIT License](LICENSE)
