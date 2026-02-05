// 1. 3D TILT EFFECT FOR PROFILE CARD
const card = document.getElementById("glassCard");
const container = document.querySelector(".profile-stage");

if (window.matchMedia("(min-width: 900px)").matches) {
  container.addEventListener("mousemove", (e) => {
    const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
    const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
    card.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
  });
  container.addEventListener("mouseleave", () => {
    card.style.transform = `rotateY(0deg) rotateX(0deg)`;
  });
}

// 2. THEME TOGGLE
const html = document.documentElement;
const themeBtn = document.querySelector(".theme-btn i");

function toggleTheme() {
  if (html.getAttribute("data-theme") === "dark") {
    html.setAttribute("data-theme", "light");
    themeBtn.classList.replace("fa-moon", "fa-sun");
  } else {
    html.setAttribute("data-theme", "dark");
    themeBtn.classList.replace("fa-sun", "fa-moon");
  }
}

// 3. CHATBOT LOGIC
function toggleChat() {
  document.getElementById("chatBox").classList.toggle("active");
}

function sendMessage(type) {
  const chatArea = document.getElementById("chatMessages");
  let userText, botText;

  if (type === "services") {
    userText = "What services do you offer?";
    botText =
      "I specialize in Full Stack MERN development, SaaS MVP creation, and API architecture.";
  } else if (type === "tech") {
    userText = "What is your tech stack?";
    botText =
      "I strictly use the MERN stack (MongoDB, Express, React, Node) plus Next.js, TypeScript, and AWS.";
  } else if (type === "rate") {
    userText = "What are your rates?";
    botText =
      "My rates are negotiable based on the project scope, complexity, and timeline. I'm open to discussing a budget that fits your needs!";
  } else {
    userText = "I want to hire you.";
    botText =
      "Fantastic! Please email me at nebiyumussie.12@gmail.com to schedule a discovery call.";
  }

  // Append User Message
  chatArea.innerHTML += `<div class="msg msg-user">${userText}</div>`;
  chatArea.scrollTop = chatArea.scrollHeight;

  // Simulate Typing Delay
  setTimeout(() => {
    chatArea.innerHTML += `<div class="msg msg-bot">${botText}</div>`;
    chatArea.scrollTop = chatArea.scrollHeight;
  }, 600);
}

// 4. PARTICLE BACKGROUND
const canvas = document.getElementById("canvas-bg");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2;
    this.speedX = Math.random() * 0.5 - 0.25;
    this.speedY = Math.random() * 0.5 - 0.25;
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if (this.x > canvas.width || this.x < 0) this.speedX *= -1;
    if (this.y > canvas.height || this.y < 0) this.speedY *= -1;
  }
  draw() {
    ctx.fillStyle = "rgba(79, 70, 229, 0.5)";
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

function initParticles() {
  for (let i = 0; i < 50; i++) particles.push(new Particle());
}
function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < particles.length; i++) {
    particles[i].update();
    particles[i].draw();
    for (let j = i; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 100) {
        ctx.strokeStyle = `rgba(79, 70, 229, ${1 - dist / 100})`;
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(animateParticles);
}
initParticles();
animateParticles();
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});