cd ~/discovery_piscine
mkdir -p cell03/ex00
cd cell03/ex00

cat << 'EOF' > background.css
* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

body {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 16px;
    background-color: #ffffff;
    transition: background-color 0.25s ease;
}

#change-bg-btn {
    padding: 14px 28px;
    font-size: 1.1rem;
    font-weight: 600;
    color: #ffffff;
    background-color: #1e293b;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);
    transition: transform 0.15s ease, background-color 0.2s ease;
}

#change-bg-btn:hover {
    background-color: #334155;
    transform: translateY(-2px);
}

#change-bg-btn:active {
    transform: translateY(0);
}

#color-code {
    font-family: monospace;
    font-size: 1rem;
    color: #0f172a;
    background-color: rgba(255, 255, 255, 0.8);
    padding: 6px 12px;
    border-radius: 6px;
}
EOF

cat << 'EOF' > background.js
const btn = document.getElementById("change-bg-btn");
const colorLabel = document.getElementById("color-code");

function getRandomHexColor() {
    const hex = Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, "0");
    return `#${hex}`;
}

btn.addEventListener("click", () => {
    const randomColor = getRandomHexColor();
    document.body.style.backgroundColor = randomColor;
    colorLabel.textContent = randomColor.toUpperCase();
});
EOF

cat << 'EOF' > background.html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Change background</title>
    <link rel="stylesheet" href="background.css">
</head>
<body>
    <button id="change-bg-btn" type="button">Change background</button>
    <span id="color-code">#FFFFFF</span>
    <script src="background.js"></script>
</body>
</html>
EOF
