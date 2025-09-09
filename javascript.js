
    AOS.init({ duration: 1200 });

    function toggleMenu() {
      document.querySelector('nav').classList.toggle('active');
    }

    function showTab(tabId) {
      document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
      document.getElementById(tabId).classList.add('active');
      event.target.classList.add('active');
    }

    // Typing effect
    const roles = ["Frontend Developer", "Backend Developer", "Full Stack Developer"];
    let roleIndex = 0;
    let charIndex = 0;
    const typingElement = document.getElementById("typing");

    function typeRole() {
      if (charIndex < roles[roleIndex].length) {
        typingElement.textContent += roles[roleIndex].charAt(charIndex);
        charIndex++;
        setTimeout(typeRole, 100);
      } else {
        setTimeout(eraseRole, 1500);
      }
    }

    function eraseRole() {
      if (charIndex > 0) {
        typingElement.textContent = roles[roleIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(eraseRole, 50);
      } else {
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(typeRole, 500);
      }
    }

    document.addEventListener("DOMContentLoaded", () => {
      typeRole();
    });
  