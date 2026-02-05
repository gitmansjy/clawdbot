#!/usr/bin/env node
import { stdin, argv, env, exit } from "process";

async function readStdin() {
  const chunks = [];
  for await (const chunk of stdin) chunks.push(chunk);
  return chunks.length ? Buffer.concat(chunks).toString("utf8").trim() : null;
}

async function main() {
  const webhook = env.FEISHU_BOT_WEBHOOK || argv[2];
  if (!webhook) {
    console.error("Usage: FEISHU_BOT_WEBHOOK=<url> node scripts/send-feishu.mjs [<webhookUrl>] [<message>]");
    exit(2);
  }

  const messageArg = argv[3];
  const stdinBody = await readStdin();
  const text = messageArg ?? stdinBody ?? "hello from OpenClaw";

  const body = {
    msg_type: "text",
    content: { text },
  };

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const textRes = await res.text();
    if (!res.ok) {
      console.error("Feishu webhook returned non-OK status:", res.status, textRes);
      exit(3);
    }
    console.log("Sent OK:", res.status, textRes);
  } catch (err) {
    console.error("Request failed:", err);
    exit(4);
  }
}

main();
