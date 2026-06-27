// ===============================
// 🍛 FULL WEEKLY MENU DATA
// ===============================

const todayDay = new Date().toLocaleString('en-US', { weekday: 'short' }).toLowerCase();

const weeklyMenu = {
mon: [
{ name:"Idli", price:30 },
{ name:"Fried Idli", price:40 },
{ name:"Sambar", price:20 },
{ name:"Egg", price:15 },
{ name:"Dal Makhni", price:60 },
{ name:"Rice", price:30 },
{ name:"Veg Manchurian", price:70 },
{ name:"Veg Fried Rice", price:80 },
{ name:"Gulab Jamun", price:25 }
],
tue: [
{ name:"Vermicelli", price:35 },
{ name:"Poha", price:30 },
{ name:"Jalebi", price:35 },
{ name:"Bhindi Aloo", price:55 },
{ name:"Jeera Rice", price:35 },
{ name:"Veg Kolhapuri", price:65 },
{ name:"Missi Roti", price:20 },
{ name:"Kheer", price:35 }
],
wed: [
{ name:"Uttapam", price:40 },
{ name:"Banana", price:10 },
{ name:"Paneer Do Pyaza", price:80 },
{ name:"Paneer Lababdar", price:85 },
{ name:"Peas Pulao", price:55 },
{ name:"Veg Biryani", price:90 },
{ name:"Chaat", price:40 },
{ name:"Ice Cream", price:30 }
],
thu: [
{ name:"Samosa", price:20 },
{ name:"Suji Chilla", price:35 },
{ name:"Sprout Chaat", price:40 },
{ name:"Kadhi Pakoda", price:60 },
{ name:"Aloo Jeera", price:45 },
{ name:"Papad", price:10 },
{ name:"Custard", price:30 }
],
fri: [
{ name:"Pav Bhaji", price:60 },
{ name:"Vada Pav", price:45 },
{ name:"Rajma", price:55 },
{ name:"Kathal", price:50 },
{ name:"Dahi Vada", price:40 },
{ name:"Kadhai Paneer", price:85 },
{ name:"Chicken Gravy", price:110 },
{ name:"Kaju Katli", price:45 }
],
sat: [
{ name:"Dosa", price:50 },
{ name:"Chole Bhature", price:70 },
{ name:"Rasam", price:30 },
{ name:"Mix Veg", price:60 },
{ name:"Paratha", price:25 },
{ name:"Moong Halwa", price:40 }
],
sun: [
{ name:"Paneer Paratha", price:65 },
{ name:"Aloo Paratha", price:55 },
{ name:"Veg Pulao", price:60 },
{ name:"Lassi", price:30 },
{ name:"Dum Aloo", price:70 },
{ name:"Egg Curry", price:75 },
{ name:"Motichoor Laddu", price:25 }
]
};

// ===============================
// VARIABLES
// ===============================

let selectedMeals = [];
let total = 0;
let currentDay = "mon";

// ===============================
// SHOW MENU
// ===============================

function showMenu(day){
    currentDay = day;

    const menuBox = document.getElementById("menuBox");
    menuBox.innerHTML = "";

    weeklyMenu[day].forEach(item => {
        menuBox.innerHTML += `
        <div class="food-card">
            <h3>${item.name}</h3>
            <p>₹${item.price}</p>
            <button id="btn-${item.name}" onclick="toggleMeal('${item.name}',${item.price})">
    Add Meal
</button>
        </div>`;
    });
}

// ===============================
// ADD MEAL
// ===============================

function toggleMeal(name, price){

    const index = selectedMeals.indexOf(name);
    const btn = document.getElementById(`btn-${name}`);

    if(index !== -1){
        // ❌ REMOVE ITEM
        selectedMeals.splice(index, 1);
        total -= price;

        btn.innerText = "Add Meal";
        btn.style.background = "#E07A3F";

    } else {
        // ✅ ADD ITEM
        selectedMeals.push(name);
        total += price;

        btn.innerText = "Remove";
        btn.style.background = "#ef4444"; // red
    }

    // 🔄 Update UI
    document.getElementById("selectedMeal").innerText =
        selectedMeals.length ? selectedMeals.join(", ") : "None";

    document.getElementById("todayTotal").innerText = total;

    // 💾 Save
    localStorage.setItem("selectedMeals", JSON.stringify(selectedMeals));
    localStorage.setItem("totalAmount", total);
    updateConfirmButton();
}
// ===============================
// SEARCH FEATURE
// ===============================

document.addEventListener("DOMContentLoaded", function(){

    const searchBox = document.querySelector(".search");

    if(searchBox){
        searchBox.addEventListener("keypress", function(e){

            if(e.key === "Enter"){
                e.preventDefault();

                const value = this.value.toLowerCase().trim();
                let found = false;

                const cards = document.querySelectorAll(".food-card");

                cards.forEach(card => {
                    const itemName = card.querySelector("h3").innerText.toLowerCase();

                    if(itemName.includes(value)){
                        card.scrollIntoView({ behavior:"smooth", block:"center" });

                        card.style.boxShadow = "0 0 20px #E07A3F";

                        setTimeout(() => card.style.boxShadow = "", 2000);

                        found = true;
                    }
                });

                if(!found) alert("Not available ❌");
            }
        });
    }
});

// ===============================
// LOAD DATA ON PAGE LOAD
// ===============================

window.onload = function () {

    let storedTotal = localStorage.getItem("totalAmount");
    let meals = JSON.parse(localStorage.getItem("selectedMeals")) || [];

    if (!storedTotal) storedTotal = 0;

    total = parseInt(storedTotal);
    selectedMeals = meals;

    // ✅ Load menu FIRST
    showMenu(todayDay);
    restrictDays();

    // ✅ THEN update UI
    if (meals.length > 0) {
        document.getElementById("selectedMeal").innerText = meals.join(", ");
    }

    document.getElementById("todayTotal").innerText = total;

    // ✅ NOW restore button states
    selectedMeals.forEach(meal => {
        const btn = document.getElementById(`btn-${meal}`);
        if(btn){
            btn.innerText = "Remove";
            btn.style.background = "#ef4444";
        }
    });

    // ✅ 🔥 THIS WAS MISSING
    updateConfirmButton();
};

// ===============================
// RESTRICT DAYS
// ===============================

function restrictDays(){
    document.querySelectorAll(".days button").forEach(btn => {

        const btnDay = btn.innerText.toLowerCase();

        if(btnDay !== todayDay){
            btn.style.opacity = "0.4";
            btn.style.pointerEvents = "none";
        }else{
            btn.style.background = "#E07A3F";
        }
    });
}