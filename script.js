// 🌸 קובץ לוגיקה ראשי לאתר Renana Balloon
// כל הקוד כאן כתוב בצורה מודולרית – כל חלק אחראי על אזור שונה באתר

document.addEventListener("DOMContentLoaded", () => {
  console.log("🎈 Renana Balloon website loaded!");

  // כפתור התחלת הזמנה
  const startOrderBtn = document.getElementById("startOrderBtn");
  if (startOrderBtn) {
    startOrderBtn.addEventListener("click", () => {
      // בהמשך ננווט לעמוד ההזמנה האמיתי
      window.location.href = "order.html";
    });
  }

  // דוגמה לטעינת נתונים מקובץ JSON (לשימוש עתידי)
  loadData();
});

// 📦 פונקציה שתטען נתונים מהדאטאבייס (כשתהיה לנו טבלה או קובץ JSON)
async function loadData() {
  try {
    const response = await fetch("data/data.json"); // בעתיד נשים שם את המחירים
    if (!response.ok) throw new Error("קובץ הנתונים לא נמצא");
    const data = await response.json();
    console.log("💾 נתונים נטענו בהצלחה:", data);
  } catch (error) {
    console.warn("⚠️ שגיאה בטעינת הנתונים:", error.message);
  }
}
