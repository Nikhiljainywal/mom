document.addEventListener("DOMContentLoaded", () => {

  const music = document.getElementById("bgMusic");
  const openBtn = document.getElementById("openMemories");
  const landing = document.getElementById("landing");
  const memories = document.getElementById("memories");
  const gifContainer = document.getElementById("bgGifs");

  const photos = document.querySelectorAll(".memory");
  const complimentEl = document.getElementById("compliment");
  const finalMessage = document.getElementById("finalMessage");

  document.body.addEventListener("click", () => {
    music.volume = 0.6;
    music.play().catch(()=>{});
  }, { once:true });

  openBtn.addEventListener("click", () => {
    landing.style.display = "none";
    memories.classList.remove("hidden");

    photos.forEach((img,i)=>{
      setTimeout(()=>img.classList.add("show"), i*200);
    });

    setTimeout(()=>{
      finalMessage.classList.add("show");
    }, photos.length*200 + 600);
  });

  const compliments = [
    "You make everything better 💖",
    "My favorite person 🌹",
    "Forever my rose 🌸",
    "Every day with you is special ❤️"
  ];

  let ci = 0;
  complimentEl.textContent = compliments[0];
  setInterval(()=>{
    ci = (ci+1)%compliments.length;
    complimentEl.textContent = compliments[ci];
  },4000);

  /* BACKGROUND GIFS — PERFECT REFERENCE */
  const gifs = Array.from({ length: 10 }, (_, i) => `gifs/gif${i + 1}.gif`);

  for (let i = 0; i < 200; i++) {
    const img = document.createElement("img");
    img.src = gifs[Math.floor(Math.random() * gifs.length)];
    img.className = "bg-gif";

    img.style.top = Math.random() * 100 + "%";
    img.style.left = Math.random() * 100 + "%";
    img.style.width = 40 + Math.random() * 60 + "px";
    img.style.opacity = 0.15 + Math.random() * 0.25;

    const rotation = Math.random() * 60 - 30;
    img.style.setProperty("--rotate", rotation + "deg");

    gifContainer.appendChild(img);
  }

});
