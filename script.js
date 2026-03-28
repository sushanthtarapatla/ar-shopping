document.addEventListener("DOMContentLoaded", () => {
  const panel = document.getElementById("infoPanel");
  const title = document.getElementById("title");
  const desc = document.getElementById("desc");
  const buyBtn = document.getElementById("buyBtn");

  const marker1 = document.querySelector("#marker1");
  const marker2 = document.querySelector("#marker2");
  const marker3 = document.querySelector("#marker3");

  panel.style.display = "none";

  marker1.addEventListener("markerFound", () => {
    title.innerText = "Smartphone";
    desc.innerText = "₹1,50,000 | 128GB | 48MP Camera";
    panel.style.display = "block";
    buyBtn.onclick = () => window.open("https://www.apple.com/in/shop/buy-iphone/iphone-17-pro/6.9%22-display-512gb-silver?cid=aos-in-seo-pla-iphone-iphone");
  });

  marker2.addEventListener("markerFound", () => {
    title.innerText = "Running Shoes";
    desc.innerText = "₹5,000 | Lightweight | Comfortable";
    panel.style.display = "block";
    buyBtn.onclick = () => window.open("https://www.adidas.co.in/duramo-sl-shoes/IE7963.html");
  });

  marker3.addEventListener("markerFound", () => {
    title.innerText = "car";
    desc.innerText = "₹5,000 | Fitness Tracking | Heart Rate";
    panel.style.display = "block";
    buyBtn.onclick = () => window.open("https://example.com/watch");
  });

  [marker1, marker2, marker3].forEach(marker => {
    marker.addEventListener("markerLost", () => {
      panel.style.display = "none";
    });
  });
});