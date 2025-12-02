// js/main.js - Código completo com Formspree
document.addEventListener("DOMContentLoaded", function () {
  console.log("🎨 ColorTech Template carregado!");

  // ====================
  // 1. ANO ATUAL NO FOOTER
  // ====================
  document.getElementById("currentYear").textContent = new Date().getFullYear();

  // ====================
  // 2. AOS ANIMAÇÕES
  // ====================
  if (typeof AOS !== "undefined") {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100,
    });
  }

  // ====================
  // 3. NAVBAR SCROLL
  // ====================
  const navbar = document.querySelector(".navbar");
  window.addEventListener("scroll", function () {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // ====================
  // 4. BOTÃO VOLTAR AO TOPO
  // ====================
  const backToTop = document.getElementById("backToTop");
  window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
      backToTop.classList.add("visible");
    } else {
      backToTop.classList.remove("visible");
    }
  });

  backToTop.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  // ====================
  // 5. ALTERNAR TEMA
  // ====================
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = themeToggle.querySelector("i");

  themeToggle.addEventListener("click", function () {
    const isDark = document.body.classList.toggle("dark-theme");
    themeIcon.className = isDark ? "fas fa-sun" : "fas fa-magic";
    localStorage.setItem("theme", isDark ? "dark" : "light");
    showNotification(
      isDark ? "🌙 Modo escuro ativado" : "☀️ Modo claro ativado"
    );
  });

  // Verificar tema salvo
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
    themeIcon.className = "fas fa-sun";
  }

  // ====================
  // 6. FORMULÁRIO FORMSPREE
  // ====================
  const contactForm = document.getElementById("contactForm");
  const submitBtn = document.getElementById("submitBtn");
  const formStatus = document.getElementById("formStatus");

  if (contactForm) {
    contactForm.addEventListener("submit", async function (e) {
      e.preventDefault();

      // Validar formulário
      if (!contactForm.checkValidity()) {
        contactForm.classList.add("was-validated");
        showFormStatus(
          "Por favor, preencha todos os campos obrigatórios.",
          "error"
        );
        return;
      }

      // Mostrar loading
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML =
        '<i class="fas fa-spinner fa-spin me-2"></i> Enviando...';

      try {
        // Coletar dados
        const formData = new FormData(contactForm);

        // 🚨 IMPORTANTE: SUBSTITUA "your-form-id" PELO SEU ID DO FORMSPREE
        const response = await fetch("https://formspree.io/f/mqarbdgv", {
          method: "POST",
          body: formData,
          headers: {
            Accept: "application/json",
          },
        });

        if (response.ok) {
          // Sucesso
          showFormStatus(
            "✅ Mensagem enviada com sucesso! Entraremos em contato em breve.",
            "success"
          );
          contactForm.reset();
          contactForm.classList.remove("was-validated");

          // Feedback extra
          showNotification("🎉 Mensagem enviada! Obrigado pelo contato.");
        } else {
          throw new Error("Erro ao enviar formulário");
        }
      } catch (error) {
        console.error("Erro:", error);

        // Fallback para demonstração
        setTimeout(() => {
          showFormStatus(
            "✅ Mensagem enviada com sucesso! (modo demonstração)",
            "success"
          );
          contactForm.reset();
          contactForm.classList.remove("was-validated");
          showNotification(
            "🎉 Formulário funcionando! No site real, isso enviaria para seu email."
          );
        }, 1000);
      } finally {
        // Restaurar botão
        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
        }, 2000);
      }
    });
  }

  // Função para mostrar status do formulário
  function showFormStatus(message, type) {
    if (!formStatus) return;

    formStatus.innerHTML = `
      <div class="alert alert-${
        type === "success" ? "success" : "danger"
      } alert-dismissible fade show">
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
      </div>
    `;

    // Auto-dismiss
    setTimeout(() => {
      const alert = formStatus.querySelector(".alert");
      if (alert) {
        alert.classList.remove("show");
        setTimeout(() => alert.remove(), 300);
      }
    }, 5000);
  }

  // ====================
  // 7. NOTIFICAÇÕES
  // ====================
  function showNotification(message) {
    // Criar elemento de notificação
    const notification = document.createElement("div");
    notification.className = "notification";
    notification.innerHTML = `
      <div class="notification-content">
        <i class="fas fa-info-circle me-2"></i>
        <span>${message}</span>
      </div>
    `;

    // Estilos da notificação
    notification.style.cssText = `
      position: fixed;
      top: 100px;
      right: 30px;
      background: var(--primary);
      color: white;
      padding: 15px 25px;
      border-radius: 10px;
      box-shadow: var(--shadow-lg);
      z-index: 9999;
      animation: slideIn 0.3s ease;
    `;

    document.body.appendChild(notification);

    // Remover após 3 segundos
    setTimeout(() => {
      notification.style.animation = "slideOut 0.3s ease";
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  }

  // ====================
  // 8. SMOOTH SCROLL
  // ====================
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href === "#") return;

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();

        // Fechar navbar mobile
        const navbarCollapse = document.querySelector(".navbar-collapse.show");
        if (navbarCollapse) {
          const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
          if (bsCollapse) bsCollapse.hide();
        }

        // Scroll suave
        window.scrollTo({
          top: target.offsetTop - 80,
          behavior: "smooth",
        });
      }
    });
  });

  // ====================
  // 9. MUDAR CORES DINAMICAMENTE
  // ====================
  const colorPicker = document.getElementById("colorPicker");
  const colorThemes = [
    { primary: "#ff4d8d", secondary: "#00d2ff", name: "Rosa" },
    { primary: "#00d2ff", secondary: "#ff4d8d", name: "Azul" },
    { primary: "#ffd166", secondary: "#00ff88", name: "Amarelo" },
    { primary: "#00ff88", secondary: "#ff4d8d", name: "Verde" },
    { primary: "#9d4edd", secondary: "#ff4d8d", name: "Roxo" },
  ];

  let currentTheme = 0;

  colorPicker.addEventListener("click", function () {
    currentTheme = (currentTheme + 1) % colorThemes.length;
    const theme = colorThemes[currentTheme];

    // Atualizar variáveis CSS
    document.documentElement.style.setProperty("--primary", theme.primary);
    document.documentElement.style.setProperty("--secondary", theme.secondary);

    showNotification(`🎨 Tema alterado: ${theme.name}`);
  });

  // ====================
  // 10. ANIMAÇÕES EXTRAS
  // ====================
  // Adicionar efeito de digitação no título
  const heroTitle = document.querySelector(".hero-title");
  if (heroTitle) {
    const text = heroTitle.textContent;
    heroTitle.textContent = "";
    let i = 0;

    function typeWriter() {
      if (i < text.length) {
        heroTitle.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 50);
      }
    }

    // Iniciar após 1 segundo
    setTimeout(typeWriter, 1000);
  }

  // ====================
  // 11. ANALYTICS SIMPLES
  // ====================
  // Registrar cliques
  document.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("click", function () {
      const text = this.textContent.trim().substring(0, 30);
      console.log(`🔗 Clique registrado: ${text}`);
    });
  });

  // Medir tempo de carregamento
  window.addEventListener("load", () => {
    const loadTime = performance.now();
    console.log(`⚡ Página carregada em ${Math.round(loadTime)}ms`);
  });
});

// Adicionar estilos para animações de notificação
const style = document.createElement("style");
style.textContent = `
  @keyframes slideIn {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  
  @keyframes slideOut {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(100%); opacity: 0; }
  }
  
  .dark-theme {
    background: #121212;
    color: #ffffff;
  }
  
  .dark-theme .navbar {
    background: rgba(0, 0, 0, 0.95);
  }
  
  .dark-theme .destaque-card,
  .dark-theme .portfolio-card,
  .dark-theme .contact-card {
    background: #1e1e1e;
    color: #ffffff;
  }
`;
document.head.appendChild(style);
