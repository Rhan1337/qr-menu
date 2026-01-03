#!/usr/bin/env bash

echo "Kurulum basladi..."

cat > index.html << 'EOF'
<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>Maison Noir</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Maison Noir QR Menü</h1>
  <p>Kurulum basarili 🎉</p>
</body>
</html>
EOF

cat > style.css << 'EOF'
body {
  background: #0b0b0f;
  color: gold;
  font-family: Arial, sans-serif;
  text-align: center;
  padding-top: 40px;
}
EOF

cat > maison-noir.code-workspace << 'EOF'
{
  "folders": [{ "path": "." }],
  "settings": {
    "editor.formatOnSave": true
  }
}
EOF

echo "Dosyalar olusturuldu ✔️"

