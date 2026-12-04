cd ~/discovery_piscine/cell03
mkdir ex02
cd ex02

cat << 'EOF' > calc.css
* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

body {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #f1f5f9;
    padding: 20px;
}

.calc-form {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
    background-color: #ffffff;
    padding: 24px;
    border-radius: 10px;
    box-shadow: 0 8px 20px rgba(15, 23, 42, 0.1);
}

.calc-form input[type="text"],
.calc-form select {
    padding: 10px 12px;
    font-size: 1rem;
    border: 1px solid #cbd5e1;
    border-radius: 6px;
}

.calc-form input[type="text"] {
    width: 120px;
}

.calc-form input[type="submit"] {
    padding: 10px 18px;
    font-size: 1rem;
    font-weight: 600;
    color: #ffffff;
    background-color: #0f172a;
    border: none;
    border-radius: 6px;
    cursor: pointer;
}

.calc-form input[type="submit"]:hover {
    background-color: #334155;
}
EOF

cat << 'EOF' > calc.js
const form = document.getElementById("calc-form");
const leftInput = document.getElementById("left-operand");
const operatorSelect = document.getElementById("operator");
const rightInput = document.getElementById("right-operand");

function isPositiveInteger(value) {
    return /^\d+$/.test(value.trim());
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const rawLeft = leftInput.value;
    const rawRight = rightInput.value;
    const op = operatorSelect.value;

    if (!isPositiveInteger(rawLeft) || !isPositiveInteger(rawRight)) {
        alert("Error :(");
        return;
    }

    const left = Number(rawLeft.trim());
    const right = Number(rawRight.trim());

    if ((op === "/" || op === "%") && right === 0) {
        alert("It’s over 9000!");
        return;
    }

    let result;
    switch (op) {
        case "+":
            result = left + right;
            break;
        case "-":
            result = left - right;
            break;
        case "*":
            result = left * right;
            break;
        case "/":
            result = left / right;
            break;
        case "%":
            result = left % right;
            break;
        default:
            alert("Error :(");
            return;
    }

    alert(result);
    console.log(result);
});
EOF

cat << 'EOF' > calc.html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>It’s over 9000</title>
    <link rel="stylesheet" href="calc.css">
</head>
<body>
    <form id="calc-form" class="calc-form">
        <input type="text" id="left-operand" name="left" aria-label="Left value">
        <select id="operator" name="operator" aria-label="Operator">
            <option value="+">+</option>
            <option value="-">-</option>
            <option value="*">*</option>
            <option value="/">/</option>
            <option value="%">%</option>
        </select>
        <input type="text" id="right-operand" name="right" aria-label="Right value">
        <input type="submit" value="Try me!">
    </form>
    <script src="calc.js"></script>
</body>
</html>
EOF
