const drinks = [
  {name:"光之奶茶", love:2, shadow:0, egg:"晨光初現", img:"img/light_tea.png"},
  {name:"影之烏龍", love:0, shadow:2, egg:"夜影低語", img:"img/shadow_oolong.jpg"},
  {name:"暮影紅茶", love:1, shadow:1, egg:"夜市的秘密", img:"img/twilight_tea.jpg"},
  {name:"神秘珍奶", love:0, shadow:0, egg:"誰會是幸運兒？", img:"img/mystery_pearl.jpg"},
  {name:"加班紅茶", love:-1, shadow:3, egg:"熬夜勇者", img:"img/late_tea.jpg"},
];

const drawBtn = document.getElementById("drawBtn");
const redrawBtn = document.getElementById("redrawBtn");
const animation = document.getElementById("animation");
const resultText = document.getElementById("textResult");
const drinkImg = document.getElementById("drinkImg");
const particles = document.getElementById("particles");
const loveTotalEl = document.getElementById("loveTotal");
const shadowTotalEl = document.getElementById("shadowTotal");

let cumulative = JSON.parse(localStorage.getItem("cumulative")) || {love:0, shadow:0};

loveTotalEl.textContent = cumulative.love;
shadowTotalEl.textContent = cumulative.shadow;

function drawDrink(){

  animation.textContent = "命運正在調製你的飲料...";
  resultText.textContent = "";
  drinkImg.style.display = "none";

  let count = 0;

  const anim = setInterval(()=>{

    let temp = drinks[Math.floor(Math.random()*drinks.length)];
    animation.textContent = temp.name;

    count++;

    if(count>20){

      clearInterval(anim);

      let finalDrink = drinks[Math.floor(Math.random()*drinks.length)];

      animation.textContent = "";

      drinkImg.src = finalDrink.img;
      drinkImg.style.display = "block";

      resultText.innerHTML = `
        🧋 今日命運飲料: ${finalDrink.name}<br>
        🔮 光值: ${finalDrink.love} | 影值: ${finalDrink.shadow}<br>
        🎁 彩蛋: ${finalDrink.egg}
      `;

      cumulative.love += finalDrink.love;
      cumulative.shadow += finalDrink.shadow;

      localStorage.setItem("cumulative", JSON.stringify(cumulative));

      loveTotalEl.textContent = cumulative.love;
      shadowTotalEl.textContent = cumulative.shadow;

      if(cumulative.love >=5 && cumulative.shadow >=5){
        alert("🎉 隱藏彩蛋觸發！你發現了暮影特製神秘飲料！🌌");
      }

      createParticles(30);

      redrawBtn.style.display = "inline-block";
    }

  },100);
}

drawBtn.addEventListener("click", drawDrink);
redrawBtn.addEventListener("click", drawDrink);

function createParticles(num){

  for(let i=0;i<num;i++){

    const p = document.createElement("div");

    p.classList.add("particle");

    p.style.left = Math.random()*window.innerWidth+"px";
    p.style.top = Math.random()*50+"px";

    particles.appendChild(p);

    setTimeout(()=>{
      particles.removeChild(p)
    },2000);

  }

}