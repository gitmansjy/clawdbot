快速说明 — 使用 Feishu bot webhook 发送消息

目的
- 使用仓库内的脚本向 Feishu 群/机器人 webhook 发送简短文本消息，便于本地测试集成。

脚本
- `scripts/send-feishu.mjs`

用法（示例）

1) 直接在命令行传入 webhook 与消息：

```bash
node scripts/send-feishu.mjs https://open.feishu.cn/open-apis/bot/v2/hook/bb1498c5-ad9b-4f1f-a00d-e436fb9cdd35 "测试消息 from OpenClaw"
```

2) 使用环境变量：

```bash
FEISHU_BOT_WEBHOOK=https://open.feishu.cn/open-apis/bot/v2/hook/bb1498c5-ad9b-4f1f-a00d-e436fb9cdd35 node scripts/send-feishu.mjs "另一条消息"
```

3) 从管道读取（支持较长或包含换行的消息）：

```bash
echo "多行\n消息" | node scripts/send-feishu.mjs https://open.feishu.cn/open-apis/bot/v2/hook/bb1498c5-ad9b-4f1f-a00d-e436fb9cdd35
```

注意
- 该脚本使用 Feishu Bot 的 Incoming Webhook（v2）。你提供的 URL（例如上面示例）将直接把消息发布到对应的群/会话。
- 如果需要实现更完整的双向交互（接收事件回调、签名校验、access_token 管理），我可以继续在 `extensions/` 下创建一个更完整的插件。

下一步建议
- 先用上面脚本验证能否发送成功。发送成功后，如需在主进程中调用发送（从任务/通知等），我可以把此功能封装为 `extensions/feishu` 插件并注册到 runtime。

Windows / PowerShell 使用示例

1) 使用 `Invoke-RestMethod` 直接调用（无需 Node）：

```powershell
Invoke-RestMethod -Uri 'https://open.feishu.cn/open-apis/bot/v2/hook/bb1498c5-ad9b-4f1f-a00d-e436fb9cdd35' `
	-Method Post `
	-ContentType 'application/json' `
	-Body (@{ msg_type = 'text'; content = @{ text = '测试消息 from OpenClaw' } } | ConvertTo-Json)
```

2) 使用已安装的 Node.js 运行脚本（在安装并重启终端后）：

```powershell
node scripts/send-feishu.mjs https://open.feishu.cn/open-apis/bot/v2/hook/bb1498c5-ad9b-4f1f-a00d-e436fb9cdd35 "测试消息 from OpenClaw"
```

3) 使用 `pnpm` 脚本（如果你想用 package.json 中的脚本）：

```powershell
pnpm run send-feishu -- https://open.feishu.cn/open-apis/bot/v2/hook/bb1498c5-ad9b-4f1f-a00d-e436fb9cdd35 "测试消息 via pnpm"
```
