// YUMMY BITES FLIP BOOK MENU
const foods = [
    ["Classic Burger", 48, "🍔"],
    ["Cheese Burger", 100, "🍔"],
    ["Chicken Sandwich", 89, "🥪"],
    ["Hotdog Sandwich", 65, "🌭"],
    ["French Fries", 55, "🍟"],
    ["Chicken Nuggets", 85, "🍗"],
    ["Spaghetti", 99, "🍝"],
    ["Carbonara", 120, "🍝"],
    ["Fried Chicken", 110, "🍗"],
    ["Lumpia", 60, "🥟"],
    ["Pizza", 150, "🍕"],
    ["Club Sandwich", 110, "🥪"],
    ["Nachos", 85, "🧀"],
    ["Pancakes", 75, "🥞"],
    ["Chicken Rice Meal", 125, "🍛"]
];

const drinks = [
    ["Milk Tea", 75, "🧋"],
    ["Iced Coffee", 65, "☕"],
    ["Lemonade", 45, "🍋"],
    ["Iced Tea", 40, "🥤"],
    ["Orange Juice", 55, "🍊"],
    ["Chocolate Shake", 85, "🥤"],
    ["Strawberry Shake", 85, "🍓"],
    ["Mango Juice", 60, "🥭"],
    ["Soft Drinks", 35, "🥤"],
    ["Bottled Water", 25, "💧"]
];

let currentPage = 10;

function createItems(items) {
    return items.map(item => `
        <div class="menu-item">
            <img src="https://placehold.co/100x100/e9d6b5/49301f?text=${encodeURIComponent(item[0])}"
                 alt="${item[0]}">
            <div>
                <h3>${item[2]} ${item[0]}</h3>
                <p>₱${item[1].toFixed(2)}</p>
                <button onclick="addToCart('${item[0]}', ${item[1]})">
                    Add
                </button>
            </div>
        </div>
    `).join("");
}

const pages = [
    {
        title: "WELCOME TO YUMMY BITES ",
        content: "<p style='text-align:center;margin-top:80px'>Good Food, Good Memories!</p><p style='text-align:center;font-size:55px'>🍔</p><p style='text-align:center'>Our Delicious Food Collection</p>"
    },
    { title: "FOOD MENU", content: createItems(foods.slice(0, 5)) },
    { title: "FOOD MENU", content: createItems(foods.slice(5, 10)) },
    { title: "FOOD MENU", content: createItems(foods.slice(10, 15)) },
    { title: "DRINKS MENU", content: createItems(drinks.slice(0, 5)) },
    { title: "DRINKS MENU", content: createItems(drinks.slice(5, 10)) }
];

function showPage() {
    const left = document.getElementById("leftPage");
    const right = document.getElementById("rightPage");

    left.innerHTML = `
        <h2>${pages[currentPage].title}</h2>
        ${pages[currentPage].content}
    `;

    const next = currentPage + 1;

    if (pages[next]) {
        right.innerHTML = `
            <h2>${pages[next].title}</h2>
            ${pages[next].content}
        `;
    } else {
        right.innerHTML = `
            <h2>THANK YOU!</h2>
            <p style="text-align:center;margin-top:100px">
                Thank you for visiting Yummy Bites!
            </p>
            <p style="text-align:center;font-size:50px">❤️</p>
        `;
    }

    document.getElementById("pageNumber").textContent =
        `Pages ${currentPage + 1} - ${Math.min(currentPage + 2, pages.length)}`;
}

function nextPage() {
    if (currentPage + 2 < pages.length) {
        currentPage += 2;
        showPage();
    }
}

function previousPage() {
    if (currentPage >= 2) {
        currentPage -= 2;
        showPage();
    }
}

function addToCart(name, price) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existing = cart.find(item => item.name === name);

    if (existing) {
        existing.quantity = (existing.quantity || 1) + 1;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert(name + " added to your cart!");
}

showPage();
