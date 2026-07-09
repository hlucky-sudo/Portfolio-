(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const body = document.body;

  function initNavigation() {
    const navToggle = document.querySelector(".nav-toggle");
    const nav = document.querySelector("#primary-nav");
    const navIcon = navToggle ? navToggle.querySelector("i") : null;

    if (!navToggle || !nav) return;

    function setNavState(isOpen) {
      nav.classList.toggle("is-open", isOpen);
      body.classList.toggle("nav-open", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));

      if (navIcon) {
        navIcon.classList.toggle("bi-list", !isOpen);
        navIcon.classList.toggle("bi-x-lg", isOpen);
      }
    }

    navToggle.addEventListener("click", () => {
      setNavState(!nav.classList.contains("is-open"));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setNavState(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setNavState(false);
    });
  }

  function initScrollSpy() {
    const links = Array.from(document.querySelectorAll(".primary-nav a"));
    const sections = links
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);

    if (!links.length || !sections.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          links.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
          });
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));
  }

  function initReveal() {
    const revealItems = document.querySelectorAll("[data-reveal]");

    if (!revealItems.length) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        rootMargin: "0px 0px -10% 0px",
        threshold: 0.12,
      }
    );

    revealItems.forEach((item) => observer.observe(item));
  }

  function initBootSequence() {
    const bootSequence = document.querySelector("#boot-sequence");
    if (!bootSequence) return;

    const lines = [
      "Ingenieria informatica",
      "Ciberseguridad y analisis forense",
      "IA, datos y automatizacion",
      "Arquitectura software y producto",
    ];

    function renderStatic() {
      bootSequence.replaceChildren();
      lines.forEach((line, index) => {
        const item = document.createElement("li");
        const order = document.createElement("span");
        order.textContent = String(index + 1).padStart(2, "0");
        item.append(order, line);
        bootSequence.appendChild(item);
      });
    }

    if (prefersReducedMotion) {
      renderStatic();
      return;
    }

    bootSequence.replaceChildren();

    let lineIndex = 0;

    function typeLine() {
      if (lineIndex >= lines.length) return;

      const item = document.createElement("li");
      const order = document.createElement("span");
      const text = document.createTextNode("");
      const line = lines[lineIndex];
      let charIndex = 0;

      order.textContent = String(lineIndex + 1).padStart(2, "0");
      item.append(order, text);
      bootSequence.appendChild(item);

      const interval = window.setInterval(() => {
        text.textContent += line.charAt(charIndex);
        charIndex += 1;

        if (charIndex >= line.length) {
          window.clearInterval(interval);
          lineIndex += 1;
          window.setTimeout(typeLine, 160);
        }
      }, 14);
    }

    window.setTimeout(typeLine, 320);
  }

  function initTimeline() {
    const items = document.querySelectorAll(".timeline-item");

    items.forEach((item) => {
      const trigger = item.querySelector(".timeline-trigger");
      const detail = item.querySelector(".timeline-detail");

      if (!trigger || !detail) return;

      trigger.addEventListener("click", () => {
        const willOpen = !item.classList.contains("is-open");
        item.classList.toggle("is-open", willOpen);
        detail.hidden = !willOpen;
        trigger.setAttribute("aria-expanded", String(willOpen));
      });
    });
  }

  function initLab() {
    const labData = {
      automation: {
        status: "CAPACIDAD: AUTOMATIZACION",
        title: "Automatizacion de procesos",
        problem: "Procesos manuales lentos, repetitivos y dificiles de auditar.",
        solution: "Scripts y flujos modulares que conectan datos, reglas de negocio y validaciones.",
        stack: "Python, SQL, APIs, schedulers, logs.",
        result: "Menos friccion operativa, mas trazabilidad y mejor tiempo de respuesta.",
      },
      rag: {
        status: "CAPACIDAD: IA APLICADA",
        title: "IA / RAG conceptual",
        problem: "Conocimiento disperso entre documentos, herramientas y conversaciones.",
        solution: "Capa de recuperacion contextual con prompts, fuentes verificables y flujos de asistencia.",
        stack: "Embeddings, RAG, vector search, Python, API orchestration.",
        result: "Respuestas con contexto, menos busqueda manual y mejor toma de decisiones.",
      },
      security: {
        status: "CAPACIDAD: CIBERSEGURIDAD",
        title: "Ciberseguridad / auditoria",
        problem: "Superficie de ataque poco visible y controles tecnicos sin priorizacion.",
        solution: "Revision por capas: activos, riesgos, configuraciones, accesos y evidencias.",
        stack: "Risk analysis, hardening, logs, network review, documentation.",
        result: "Mapa de riesgos claro y acciones tecnicas priorizadas.",
      },
      forensics: {
        status: "CAPACIDAD: FORENSE DIGITAL",
        title: "Analisis forense",
        problem: "Hechos digitales complejos que deben explicarse con rigor legal y tecnico.",
        solution: "Preservacion, analisis, linea temporal, trazabilidad y documentacion comprensible.",
        stack: "Forensic method, chain of custody, metadata, artifacts, reporting.",
        result: "Evidencia defendible y claridad tecnica para decisiones legales.",
      },
      dashboards: {
        status: "CAPACIDAD: DATA PRODUCTS",
        title: "Dashboards operativos",
        problem: "Datos disponibles pero poco accionables para seguimiento y decision.",
        solution: "Paneles centrados en KPIs, señales de estado, alertas y lectura operativa.",
        stack: "SQL, data modeling, visualization, automations, reporting.",
        result: "Visibilidad de negocio y lectura rapida de lo que requiere accion.",
      },
      api: {
        status: "CAPACIDAD: INTEGRACIONES",
        title: "Integraciones API",
        problem: "Herramientas aisladas que obligan a duplicar datos y trabajo manual.",
        solution: "Conectores robustos con validacion, control de errores y trazabilidad de eventos.",
        stack: "REST APIs, webhooks, auth, Python, queues, structured logs.",
        result: "Sistemas conectados, menos tareas repetidas y operaciones mas fiables.",
      },
      cloud: {
        status: "CAPACIDAD: ARQUITECTURA",
        title: "Cloud architecture",
        problem: "Sistemas que crecen sin estructura, observabilidad ni criterios de despliegue.",
        solution: "Diseño modular con separacion de responsabilidades, seguridad y escalabilidad.",
        stack: "Cloud services, APIs, identity, monitoring, deployment pipelines.",
        result: "Base preparada para evolucionar sin perder control tecnico.",
      },
    };

    const buttons = document.querySelectorAll(".lab-card");
    const fields = {
      status: document.querySelector("#lab-status"),
      title: document.querySelector("#lab-title"),
      problem: document.querySelector("#lab-problem"),
      solution: document.querySelector("#lab-solution"),
      stack: document.querySelector("#lab-stack"),
      result: document.querySelector("#lab-result"),
    };

    if (!buttons.length || Object.values(fields).some((field) => !field)) return;

    function setLab(key) {
      const data = labData[key];
      if (!data) return;

      Object.entries(fields).forEach(([field, element]) => {
        element.textContent = data[field];
      });

      buttons.forEach((button) => {
        const isActive = button.dataset.lab === key;
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
      });
    }

    buttons.forEach((button) => {
      button.addEventListener("click", () => setLab(button.dataset.lab));
    });
  }

  function initEmailCopy() {
    const copyButton = document.querySelector("#copy-email");
    const emailNode = document.querySelector("#contact-email");
    const feedback = document.querySelector("#copy-feedback");

    if (!copyButton || !emailNode || !feedback) return;

    function setFeedback(message) {
      feedback.textContent = message;
      window.setTimeout(() => {
        if (feedback.textContent === message) feedback.textContent = "";
      }, 2400);
    }

    function fallbackCopy(text) {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();

      try {
        document.execCommand("copy");
        setFeedback("Email copiado al portapapeles.");
      } catch (error) {
        setFeedback("No se pudo copiar automaticamente.");
      } finally {
        textarea.remove();
      }
    }

    copyButton.addEventListener("click", async () => {
      const email = emailNode.textContent.trim();

      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(email);
          setFeedback("Email copiado al portapapeles.");
          return;
        } catch (error) {
          fallbackCopy(email);
          return;
        }
      }

      fallbackCopy(email);
    });
  }

  function initConsole() {
    const form = document.querySelector("#console-form");
    const input = document.querySelector("#console-input");
    const output = document.querySelector("#console-output");

    if (!form || !input || !output) return;

    const responses = {
      help: [
        "Comandos disponibles: skills, projects, contact, kairon, forensics, ai, services, clear.",
      ],
      skills: [
        "Core: arquitectura software, ciberseguridad, automatizacion, IA aplicada, datos y analisis forense.",
        "Herramientas: Python, SQL/Oracle, APIs, dashboards, documentacion tecnica y criterio de seguridad.",
      ],
      projects: [
        "Destacados: automatizaciones empresariales, practica forense digital, dashboards con IA, arquitectura de productos internos y Kairon como proyecto fundador.",
      ],
      contact: [
        "Email: mjohnmenacho@gmail.com",
        "Phone: +34 686 486 850",
        "Base: Murcia, Spain.",
      ],
      kairon: [
        "Kairon Technology aparece aqui como proyecto/fundacion profesional.",
        "Esta web es el portfolio independiente de John Marco, no la web ni la identidad visual de Kairon.",
      ],
      forensics: [
        "Forense digital: preservacion de evidencia, analisis tecnico, lineas temporales, informes y claridad legal.",
      ],
      ai: [
        "IA aplicada: RAG conceptual, productos de datos, automatizacion, decision support y flujos inteligentes.",
      ],
      services: [
        "Servicios: peritaje informatico, ciberseguridad, arquitectura software, IA aplicada, automatizacion, formacion y colaboracion tecnica.",
      ],
    };

    function addLine(text, isPrompt) {
      const line = document.createElement("p");

      if (isPrompt) {
        const prompt = document.createElement("span");
        prompt.textContent = "john@portfolio";
        line.append(prompt, ` ${text}`);
      } else {
        line.textContent = text;
      }

      output.appendChild(line);
      output.scrollTop = output.scrollHeight;
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const rawCommand = input.value.trim();
      const command = rawCommand.toLowerCase().split(/\s+/)[0];

      if (!rawCommand) return;

      if (command === "clear") {
        output.replaceChildren();
        input.value = "";
        return;
      }

      addLine(rawCommand, true);

      if (responses[command]) {
        responses[command].forEach((line) => addLine(line, false));
      } else {
        addLine(`Command not found: ${rawCommand}. Try help.`, false);
      }

      input.value = "";
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    initScrollSpy();
    initReveal();
    initBootSequence();
    initTimeline();
    initLab();
    initEmailCopy();
    initConsole();
  });
})();
