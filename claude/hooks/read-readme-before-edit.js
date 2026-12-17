// PreToolUse hook (Write|Edit): inject the current readme.txt content as
// additionalContext so Claude always reads it right before editing.
// Non-blocking: if readme.txt is missing or unreadable, output nothing.
const fs = require('fs');
const path = require('path');

const candidates = [
  path.join(process.cwd(), 'readme.txt'),
  'E:/claude/static-homepage/readme.txt',
];

let content = null;
for (const p of candidates) {
  try {
    content = fs.readFileSync(p, 'utf8');
    break;
  } catch (_) {
    // try next
  }
}

let out = {};
if (content !== null) {
  out = {
    hookSpecificOutput: {
      hookEventName: 'PreToolUse',
      additionalContext:
        '[readme.txt 提醒] 编辑前请先阅读下方当前 readme.txt 内容并遵守其中的约定：\n\n' +
      content,
    },
  };
}

process.stdout.write(JSON.stringify(out));
