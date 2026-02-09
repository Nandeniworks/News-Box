const container = document.getElementById("newsContainer");

async function getNews() {
    const response = await fetch("https://api.sampleapis.com/futurama/episodes");
    const data = await response.json();

    data.slice(0, 6).forEach(item => {
        const div = document.createElement("div");
        div.className = "card";
        div.innerHTML = `
            <h3>${item.title}</h3>
            <p>${item.desc}</p>
        `;
        container.appendChild(div);
    });
}

getNews();