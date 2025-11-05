

let scriptURL = "https://script.google.com/macros/s/AKfycbyBZRot0Y4J_WArSW9xj7j6krw5YVhk7IpQ_9JQZqHhvRZfTTsyQ0yZme1Ne6jhvnB6/exec";

let form = document.getElementById("form_contect");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  fetch(scriptURL, {
    method: "POST",
    body: new FormData(form),
  })
    .then((response) => {
      if (response.ok) {
        alert("✅ تم إرسال البيانات بنجاح!");
        setTimeout(() => {
        localStorage.removeItem("cart");
          window.location.reload();
        }, 3000);
      } else {
        alert("⚠️ حدث خطأ أثناء الإرسال. حاول مرة أخرى.");
      }
    })
    .catch((error) => {
      console.error("❌ error:", error.message);
      alert("❌ لم يتم إرسال البيانات. تحقق من الاتصال بالإنترنت.");
    });
});







