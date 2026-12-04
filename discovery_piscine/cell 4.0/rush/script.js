// 1. ข้อมูลสินค้า (สามารถเปลี่ยน path รูปเป็น images/ชื่อไฟล์.jpg ของคุณเองได้)
const products = [
    {
        id: 1,
        name: "สตั๊ด Speed Pro FG",
        category: "boots",
        price: 3290,
        image: "https://placehold.co/300x200/18181b/ffffff?text=Football+Boots+1"
    },
    {
        id: 2,
        name: "สตั๊ด Control Master AG",
        category: "boots",
        price: 2890,
        image: "https://placehold.co/300x200/16a34a/ffffff?text=Football+Boots+2"
    },
    {
        id: 3,
        name: "ถุงเท้าฟุตบอลกันลื่น Pro Grip",
        category: "socks",
        price: 290,
        image: "https://placehold.co/300x200/2563eb/ffffff?text=Grip+Socks"
    },
    {
        id: 4,
        name: "ถุงเท้าแข่งยาวมาตรฐาน",
        category: "socks",
        price: 190,
        image: "https://placehold.co/300x200/4f46e5/ffffff?text=Match+Socks"
    },
    {
        id: 5,
        name: "ลูกฟุตบอล Match Pro เบอร์ 5",
        category: "balls",
        price: 1450,
        image: "https://placehold.co/300x200/dc2626/ffffff?text=Match+Ball"
    },
    {
        id: 6,
        name: "ลูกฟุตบอลซ้อมสนามหญ้าเทียม",
        category: "balls",
        price: 790,
        image: "https://placehold.co/300x200/ea580c/ffffff?text=Training+Ball"
    }
];

const categoryNames = {
    all: "สินค้าทั้งหมด",
    boots: "หมวดหมู่: รองเท้าฟุตบอล",
    socks: "หมวดหมู่: ถุงเท้าฟุตบอล",
    balls: "หมวดหมู่: ลูกฟุตบอล"
};

let currentCategory = "all";
let cartCount = 0;
let cartTotal = 0;

// อ้างอิง DOM Elements
const productGrid = document.getElementById("product-grid");
const categoryTitle = document.getElementById("current-category-title");
const categoryButtons = document.querySelectorAll(".cat-btn");
const searchInput = document.getElementById("search-input");
const cartCountEl = document.getElementById("cart-count");
const cartTotalEl = document.getElementById("cart-total");
const clearCartBtn = document.getElementById("clear-cart-btn");

// 2. ฟังก์ชันแสดงรายการสินค้า
function renderProducts() {
    const keyword = searchInput.value.toLowerCase().trim();

    const filtered = products.filter((item) => {
        const matchCategory = currentCategory === "all" || item.category === currentCategory;
        const matchSearch = item.name.toLowerCase().includes(keyword);
        return matchCategory && matchSearch;
    });

    productGrid.innerHTML = "";

    if (filtered.length === 0) {
        productGrid.innerHTML = "<p>ไม่พบสินค้าที่ค้นหา</p>";
        return;
    }

    filtered.forEach((item) => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <div>
                <img src="${item.image}" alt="${item.name}">
                <h3>${item.name}</h3>
                <p class="price">${item.price.toLocaleString()} บาท</p>
            </div>
            <button class="btn-buy" onclick="addToCart(${item.price})">+ เพิ่มลงตะกร้า</button>
        `;
        productGrid.appendChild(card);
    });
}

// 3. ฟังก์ชันจัดการปุ่มเลือกหมวดหมู่
categoryButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        categoryButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        currentCategory = btn.dataset.category;
        categoryTitle.textContent = categoryNames[currentCategory];
        renderProducts();
    });
});

// 4. ฟังก์ชันค้นหาแบบ Real-time
searchInput.addEventListener("input", renderProducts);

// 5. ฟังก์ชันตะกร้าสินค้า
function addToCart(price) {
    cartCount += 1;
    cartTotal += price;
    updateCartUI();
}

clearCartBtn.addEventListener("click", () => {
    cartCount = 0;
    cartTotal = 0;
    updateCartUI();
});

function updateCartUI() {
    cartCountEl.textContent = cartCount;
    cartTotalEl.textContent = cartTotal.toLocaleString();
}

// เริ่มต้นแสดงสินค้าทั้งหมดเมื่อโหลดหน้าเว็บ
renderProducts();
