
let dataList = [];


async function fetchAge(name) {
    const status = document.getElementById("status");
    status.innerText = "Yükleniyor...";

    try {
        const response = await fetch(
            "https://api.agify.io/?name=" + name + "&country_id=TR"
        );

        if (!response.ok) {
            throw new Error("API hatası");
        }

        const data = await response.json();

        if (data.age === null) {
            status.innerText = "Bu isim için sonuç bulunamadı!";
            return;
        }

        status.innerText = "";
        dataList.push(data);
        showCards();

    } catch (error) {
        status.innerText = "Hata oluştu!";
        console.error(error);
    }
}


function showCards() {
    const container = document.getElementById("cardContainer");
    container.innerHTML = "";

    dataList.forEach(item => {
        const div = document.createElement("div");
        div.style.border = "1px solid #ccc";
        div.style.padding = "10px";
        div.style.margin = "10px";
        div.style.borderRadius = "8px";

        div.innerHTML = `
            <h3>${item.name.toUpperCase()}</h3>
            <p><b>Tahmini Yaş:</b> ${item.age}</p>
            <p><b>Veri Sayısı:</b> ${item.count}</p>
        `;

        container.appendChild(div);
    });
}


document.getElementById("searchBtn").addEventListener("click", () => {
    const input = document.getElementById("nameInput");
    const name = input.value.trim();

    if (name === "") {
        alert("Lütfen bir isim giriniz!");
        return;
    }

    fetchAge(name);
    input.value = "";
});

const themeBtn = document.createElement("button");
themeBtn.id = "themeBtn";
themeBtn.style.position = "fixed";
themeBtn.style.bottom = "20px";
themeBtn.style.right = "20px";
themeBtn.style.padding = "10px 15px";
themeBtn.style.cursor = "pointer";
themeBtn.style.borderRadius = "5px";
themeBtn.style.border = "none";
themeBtn.style.backgroundColor = "#333";
themeBtn.style.color = "#fff";
themeBtn.style.fontSize = "14px";
themeBtn.style.zIndex = "1000";
themeBtn.innerText = "🌙 Gece Modu";

document.body.appendChild(themeBtn);


function toggleTheme() {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");

   
    if (isDark) {
        themeBtn.innerText = "☀️ Gündüz Modu";
        themeBtn.style.backgroundColor = "#f0f0f0";
        themeBtn.style.color = "#333";
    } else {
        themeBtn.innerText = "🌙 Gece Modu";
        themeBtn.style.backgroundColor = "#333";
        themeBtn.style.color = "#fff";
    }

    
    localStorage.setItem("theme", isDark ? "dark" : "light");
}


themeBtn.addEventListener("click", toggleTheme);


if (localStorage.getItem("theme") === "dark") {
    
    toggleTheme(); 
   
}