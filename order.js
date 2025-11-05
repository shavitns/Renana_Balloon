// 🌸 order.js – שליטה על עמוד ההזמנה

document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".design-card");
    const options = document.getElementById("options");
    const totalPrice = document.getElementById("totalPrice");
    const balloonType = document.getElementById("balloonType");
    const colorSelect = document.getElementById("colorSelect");
    const sendBtn = document.getElementById("sendOrderBtn");

    let selectedShape = null;
    let price = 0;

    // בחירת עיצוב
    cards.forEach(card => {
        card.addEventListener("click", () => {
            cards.forEach(c => c.classList.remove("selected"));
            card.classList.add("selected");
            selectedShape = card.dataset.shape;
            options.style.display = "block";

            // הגדרת מחיר בסיס לכל צורה
            switch (selectedShape) {
                case "stand": price = 120; break;
                case "arch": price = 180; break;
                case "gate": price = 200; break;
                case "heart": price = 150; break;
            }
            totalPrice.textContent = `${price} ₪`;
        });
    });

    // שינוי סוג בלון
    balloonType.addEventListener("change", () => {
        const type = balloonType.value;
        if (type === "chrome") price += 20;
        else if (type === "transparent") price += 10;
        else price = price; // לטקס = ללא שינוי
        totalPrice.textContent = `${price} ₪`;
    });

    // שליחה לוואטסאפ
    sendBtn.addEventListener("click", () => {
        if (!selectedShape) {
            alert("אנא בחרו סוג עיצוב קודם");
            return;
        }

        const type = balloonType.value || "לטקס";
        const color = colorSelect.value;
        const message = `שלום! אני רוצה להזמין ${selectedShape} מבלוני ${type} בצבע ${color}, במחיר ${price} ₪`;
        const encodedMsg = encodeURIComponent(message);
        window.open(`https://wa.me/972501234567?text=${encodedMsg}`, "_blank");
    });
});
