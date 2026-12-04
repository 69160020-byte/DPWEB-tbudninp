cd ~/discovery_piscine/cell03
mkdir ex01
cd ex01

cat << 'EOF' > balloon.css
* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

body {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #f8fafc;
}

#balloon {
    width: 200px;
    height: 200px;
    background-color: red;
    border-radius: 50%;
    cursor: pointer;
    transition: width 0.12s ease, height 0.12s ease, background-color 0.15s ease;
}
EOF

cat << 'EOF' > balloon.js
const balloon = document.getElementById("balloon");
const colors = ["red", "green", "blue"];

let size = 200;
let colorIndex = 0;

function applyState() {
    balloon.style.width = `${size}px`;
    balloon.style.height = `${size}px`;
    balloon.style.backgroundColor = colors[colorIndex];
}

balloon.addEventListener("click", () => {
    size += 10;
    colorIndex = (colorIndex + 1) % colors.length;

    if (size > 420) {
        size = 200;
        colorIndex = 0;
    }

    applyState();
});

balloon.addEventListener("mouseleave", () => {
    size = Math.max(200, size - 5);
    colorIndex = (colorIndex - 1 + colors.length) % colors.length;
    applyState();
});
EOF

cat << 'EOF' > balloon.html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Explode this balloon</title>
    <link rel="stylesheet" href="balloon.css">
</head>
<body>
    <div id="balloon"></div>
    <script src="balloon.js"></script>
</body>
</html>
EOF
