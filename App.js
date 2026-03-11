// --- JAVASCRIPT LOGIC ---

// 1. Expanded Menu Data
const menuItems = [
    // --- FOOD ---
    {
        id: 1,
        title: "Classic Burger",
        category: "food",
        price: "$12.99",
        img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        desc: "Juicy beef patty with cheddar cheese, lettuce, and tomato."
    },
    {
        id: 2,
        title: "Margherita Pizza",
        category: "food",
        price: "$14.50",
        img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        desc: "Fresh basil, mozzarella, and our signature tomato sauce."
    },
    {
        id: 3,
        title: "Caesar Salad",
        category: "food",
        price: "$9.99",
        img: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        desc: "Crisp romaine lettuce, croutons, and parmesan."
    },
    {
        id: 4,
        title: "Grilled Chicken",
        category: "food",
        price: "$15.99",
        img: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        desc: "Herb-marinated chicken breast with roasted vegetables."
    },
    {
        id: 5,
        title: "Spaghetti Carbonara",
        category: "food",
        price: "$13.50",
        img: "https://images.unsplash.com/photo-1612874742237-6526221588e3?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        desc: "Creamy pasta with bacon, egg, and parmesan cheese."
    },
    {
        id: 6,
        title: "Beef Tacos",
        category: "food",
        price: "$11.00",
        img: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        desc: "Three soft tacos with seasoned beef, salsa, and guacamole."
    },
    {
        id: 7,
        title: "Fish & Chips",
        category: "food",
        price: "$14.00",
        img: "https://www.allrecipes.com/thmb/UzOz1b8iWbaX9ORD5jnW6RM0OoQ=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/AR-16580-Classic-Fish-and-chips-Beauty-4x3-9ca78f2929a64d48ae052008d02358e2.jpg",
        desc: "Crispy battered cod served with golden fries."
    },
    {
        id: 8,
        title: "Veggie Wrap",
        category: "food",
        price: "$10.50",
        img: "https://images.unsplash.com/photo-1540420773420-3366772f4999?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        desc: "Fresh vegetables wrapped in a whole wheat tortilla."
    },
    {
        id: 9,
        title: "BBQ Ribs",
        category: "food",
        price: "$18.99",
        img: "https://www.daringgourmet.com/wp-content/uploads/2024/04/Barbecue-Ribs-Recipe-7.jpg",
        desc: "Slow-cooked pork ribs with tangy BBQ sauce."
    },
    {
        id: 10,
        title: "Mushroom Risotto",
        category: "food",
        price: "$16.00",
        img: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        desc: "Creamy Italian rice dish with wild mushrooms."
    },
    {
        id: 11,
        title: "Chicken Sandwich",
        category: "food",
        price: "$11.50",
        img: "https://iamhomesteader.com/wp-content/uploads/2024/07/Spicy-Chicken-Sandwich-3.jpg",
        desc: "Crispy chicken breast with mayo and pickles."
    },
    {
        id: 12,
        title: "Steak Frites",
        category: "food",
        price: "$22.00",
        img: "https://images.unsplash.com/photo-1600891964092-4316c288032e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        desc: "Grilled sirloin steak with crispy french fries."
    },
    {
        id: 13,
        title: "Pasta Primavera",
        category: "food",
        price: "$13.00",
        img: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        desc: "Pasta with fresh seasonal vegetables in a light sauce."
    },
    {
        id: 14,
        title: "Sushi Platter",
        category: "food",
        price: "$25.00",
        img: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        desc: "Assorted fresh sushi rolls with soy sauce."
    },
    {
        id: 15,
        title: "Lamb Chops",
        category: "food",
        price: "$24.00",
        img: "https://www.simplyrecipes.com/thmb/oAlJf5c1EQExU3iYIGTPRlmtF-4=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/__opt__aboutcom__coeus__resources__content_migration__simply_recipes__uploads__2013__02__Rosemary-Lamb-Chops-LEAD-2-4b70775441df47848c0b4352446bac77.jpg",
        desc: "Grilled lamb chops with rosemary and garlic."
    },

    // --- DRINKS ---
    {
        id: 16,
        title: "Iced Latte",
        category: "drinks",
        price: "$4.50",
        img: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        desc: "Espresso with cold milk and ice."
    },
    {
        id: 17,
        title: "Fresh Lemonade",
        category: "drinks",
        price: "$3.99",
        img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        desc: "Freshly squeezed lemons with a hint of mint."
    },
    {
        id: 18,
        title: "Mojito",
        category: "drinks",
        price: "$8.00",
        img: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        desc: "Rum, lime, mint, and soda water."
    },
    {
        id: 19,
        title: "Hot Coffee",
        category: "drinks",
        price: "$3.00",
        img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        desc: "Freshly brewed arabica coffee."
    },
    {
        id: 20,
        title: "Orange Juice",
        category: "drinks",
        price: "$4.00",
        img: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        desc: "100% pure squeezed orange juice."
    },
    {
        id: 21,
        title: "Smoothie",
        category: "drinks",
        price: "$5.50",
        img: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        desc: "Mixed berries blended with yogurt."
    },
    {
        id: 22,
        title: "Coca Cola",
        category: "drinks",
        price: "$2.50",
        img: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        desc: "Classic cold soft drink."
    },
    {
        id: 23,
        title: "Tea",
        category: "drinks",
        price: "$3.50",
        img: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        desc: "Hot black tea with lemon."
    },
    {
        id: 24,
        title: "Milkshake",
        category: "drinks",
        price: "$6.00",
        img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        desc: "Thick vanilla milkshake with whipped cream."
    },
    {
        id: 25,
        title: "Sparkling Water",
        category: "drinks",
        price: "$2.00",
        img: "https://images.unsplash.com/photo-1564419320461-6870880221ad?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        desc: "Refreshing carbonated water."
    },

    // --- DESSERTS ---
    {
        id: 26,
        title: "Chocolate Cake",
        category: "dessert",
        price: "$6.99",
        img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        desc: "Rich chocolate layers with ganache frosting."
    },
    {
        id: 27,
        title: "Cheesecake",
        category: "dessert",
        price: "$7.50",
        img: "https://images.unsplash.com/photo-1524351199678-941a58a3df50?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        desc: "Creamy New York style cheesecake with berries."
    },
    {
        id: 28,
        title: "Ice Cream",
        category: "dessert",
        price: "$4.00",
        img: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        desc: "Vanilla bean ice cream with sprinkles."
    },
    {
        id: 29,
        title: "Apple Pie",
        category: "dessert",
        price: "$5.50",
        img: "https://daddioskitchen.com/wp-content/uploads/2022/11/IMG-2885.jpg",
        desc: "Warm apple pie with cinnamon and ice cream."
    },
    {
        id: 30,
        title: "Brownie",
        category: "dessert",
        price: "$4.50",
        img: "https://i.pinimg.com/736x/22/d0/2c/22d02c3cbb0b2ba46f0089b6c94821fa.jpg",
        desc: "Fudgy chocolate brownie with walnuts."
    },
    {
        id: 31,
        title: "Tiramisu",
        category: "dessert",
        price: "$7.00",
        img: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        desc: "Italian coffee-flavored dessert."
    },
    {
        id: 32,
        title: "Donut",
        category: "dessert",
        price: "$3.00",
        img: "https://www.mybakingaddiction.com/wp-content/uploads/2014/09/sprinkle-topped-chocolate-donuts-700x1050.jpg",
        desc: "Glazed donut with colorful sprinkles."
    },
    {
        id: 33,
        title: "Pancakes",
        category: "dessert",
        price: "$8.00",
        img: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        desc: "Fluffy pancakes with maple syrup."
    },
    {
        id: 34,
        title: "Fruit Tart",
        category: "dessert",
        price: "$6.50",
        img: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        desc: "Pastry shell filled with custard and fresh fruit."
    },
    {
        id: 35,
        title: "Waffle",
        category: "dessert",
        price: "$7.00",
        img: "https://oventhebakery.com/wp-content/uploads/2025/07/7_2_11zon.png",
        desc: "Belgian waffle with honey and butter."
    }
];

// 2. Select Elements
const menuGrid = document.getElementById('menuGrid');
const filterBtns = document.querySelectorAll('.filter-btn');

// 3. Function to Display Items
function displayMenu(items) {
    let displayMenu = items.map(function(item) {
        return `
        <div class="menu-item">
            <img src="${item.img}" alt="${item.title}" class="menu-img">
            <div class="menu-content">
                <div class="menu-header">
                    <h3 class="menu-title">${item.title}</h3>
                    <span class="menu-price">${item.price}</span>
                </div>
                <p class="menu-desc">${item.desc}</p>
            </div>
        </div>
        `;
    });
    displayMenu = displayMenu.join("");
    menuGrid.innerHTML = displayMenu;
}

// 4. Filter Function
function filterMenu(category) {
    // Update active button style
    filterBtns.forEach(btn => {
        btn.classList.remove('active');
        if(btn.innerText.toLowerCase() === category || (category === 'all' && btn.innerText === 'All')) {
            btn.classList.add('active');
        }
    });

    // Filter logic
    if (category === 'all') {
        displayMenu(menuItems);
    } else {
        const filteredItems = menuItems.filter(function(item) {
            return item.category === category;
        });
        displayMenu(filteredItems);
    }
}

// 5. Initial Load
window.addEventListener('DOMContentLoaded', function() {
    displayMenu(menuItems);
});
