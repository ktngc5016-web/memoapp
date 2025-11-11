const express = require('express');
const fs = require('fs');
const app = express();
const port = 3000;

// JSONデータを扱うための設定
app.use(express.json());

// このフォルダを公開（HTML, CSS, JSがあるフォルダ）
app.use(express.static(__dirname));

// --- メモの保存先 ---
const DATA_FILE = 'memos.json';

// --- JSONファイル読み込み ---
let memos = [];
try {
  memos = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
} catch {
  memos = [];
}

// --- メモ一覧を取得 ---
app.get('/api/memos', (req, res) => {
  res.json(memos);
});

// --- メモを追加 ---
app.post('/api/memos', (req, res) => {
  const memo = req.body;
  memos.push(memo);
  fs.writeFileSync(DATA_FILE, JSON.stringify(memos, null, 2));
  res.json({ message: 'saved' });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
