// Loading Screen
window.addEventListener("load", () => {
  const loadingScreen = document.getElementById("loading-screen")
  setTimeout(() => {
    loadingScreen.style.opacity = "0"
    setTimeout(() => {
      loadingScreen.style.display = "none"
    }, 500)
  }, 2000)
})

// Header Scroll Effect
window.addEventListener("scroll", () => {
  const header = document.querySelector(".header")
  if (window.scrollY > 100) {
    header.classList.add("scrolled")
  } else {
    header.classList.remove("scrolled")
  }
})

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      const headerHeight = document.querySelector(".header").offsetHeight
      const targetPosition = target.offsetTop - headerHeight

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      })
    }
  })
})

// Mobile Menu Toggle
const mobileMenuToggle = document.querySelector(".mobile-menu-toggle")
const nav = document.querySelector(".nav")

if (mobileMenuToggle) {
  mobileMenuToggle.addEventListener("click", function () {
    nav.classList.toggle("active")
    this.classList.toggle("active")
  })
}

// Animated Counter for Stats
function animateCounter(element, target, duration = 2000) {
  let start = 0
  const increment = target / (duration / 16)

  const timer = setInterval(() => {
    start += increment
    if (start >= target) {
      element.textContent = target
      clearInterval(timer)
    } else {
      element.textContent = Math.floor(start)
    }
  }, 16)
}

// Intersection Observer for Animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("aos-animate")

      // Animate counters when stats section is visible
      if (entry.target.classList.contains("stat-number")) {
        const target = Number.parseInt(entry.target.getAttribute("data-target"))
        animateCounter(entry.target, target)
      }
    }
  })
}, observerOptions)

// Observe elements with data-aos attributes
document.querySelectorAll("[data-aos]").forEach((el) => {
  observer.observe(el)
})

// Observe stat numbers
document.querySelectorAll(".stat-number").forEach((el) => {
  observer.observe(el)
})

// CEP Search Functionality
const cepSearch = document.getElementById("cep-search")
const searchBtn = document.querySelector(".search-btn")

if (searchBtn) {
  searchBtn.addEventListener("click", () => {
    const cep = cepSearch.value.replace(/\D/g, "")

    if (cep.length === 8) {
      searchCEP(cep)
    } else {
      alert("Por favor, digite um CEP válido com 8 dígitos.")
    }
  })
}

if (cepSearch) {
  cepSearch.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      searchBtn.click()
    }
  })

  // Format CEP input
  cepSearch.addEventListener("input", (e) => {
    let value = e.target.value.replace(/\D/g, "")
    if (value.length > 5) {
      value = value.replace(/^(\d{5})(\d)/, "$1-$2")
    }
    e.target.value = value
  })
}

// CEP Search Function
async function searchCEP(cep) {
  try {
    const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`)
    const data = await response.json()

    if (data.erro) {
      throw new Error("CEP não encontrado")
    }

    // Update results
    const resultsDiv = document.querySelector(".results")
    if (resultsDiv) {
      resultsDiv.innerHTML = `
                <div class="result-item">
                    <i class="fas fa-map-marker-alt"></i>
                    <span><strong>Endereço encontrado:</strong></span>
                </div>
                <p><strong>${data.logradouro}</strong></p>
                <p>${data.bairro}, ${data.localidade} - ${data.uf}</p>
                <p>CEP: ${data.cep}</p>
                <div style="margin-top: 1rem;">
                    <button class="btn btn-primary" onclick="scheduleCollection('${data.logradouro}, ${data.bairro}, ${data.localidade} - ${data.uf}')">
                        <i class="fas fa-calendar-plus"></i>
                        Agendar Coleta Aqui
                    </button>
                </div>
            `
    }
  } catch (error) {
    alert("Erro ao buscar CEP: " + error.message)
  }
}

// Schedule Collection Function
function scheduleCollection(address) {
  // Store address for agendamento page
  localStorage.setItem("selectedAddress", address)
  window.location.href = "agendamento.html"
}

// Contact Form
const contactForm = document.getElementById("contact-form")
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault()

    const formData = new FormData(this)
    const data = Object.fromEntries(formData)

    // Simulate form submission
    const submitBtn = this.querySelector('button[type="submit"]')
    const originalText = submitBtn.innerHTML

    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...'
    submitBtn.disabled = true

    setTimeout(() => {
      alert("Mensagem enviada com sucesso! Entraremos em contato em breve.")
      this.reset()
      submitBtn.innerHTML = originalText
      submitBtn.disabled = false
    }, 2000)
  })
}

// Back to Top Button
const backToTopBtn = document.getElementById("back-to-top")

if (backToTopBtn) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add("visible")
    } else {
      backToTopBtn.classList.remove("visible")
    }
  })

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  })
}

// Parallax Effect for Hero Section
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset
  const parallaxElements = document.querySelectorAll(".floating-leaf")

  parallaxElements.forEach((element, index) => {
    const speed = 0.5 + index * 0.1
    element.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.1}deg)`
  })
})

// Service Cards Hover Effect
document.querySelectorAll(".service-card").forEach((card) => {
  card.addEventListener("mouseenter", function () {
    this.style.transform = "translateY(-10px) scale(1.02)"
  })

  card.addEventListener("mouseleave", function () {
    this.style.transform = "translateY(0) scale(1)"
  })
})

// News Cards Animation
document.querySelectorAll(".news-card").forEach((card, index) => {
  card.style.animationDelay = `${index * 0.2}s`
})

// Initialize tooltips and other interactive elements
document.addEventListener("DOMContentLoaded", () => {
  // Add loading animation to buttons
  document.querySelectorAll(".btn").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      if (!this.classList.contains("no-loading")) {
        const ripple = document.createElement("span")
        ripple.classList.add("ripple")
        this.appendChild(ripple)

        setTimeout(() => {
          ripple.remove()
        }, 600)
      }
    })
  })

  // Add hover effects to cards
  document.querySelectorAll(".service-card, .news-card").forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.boxShadow = "0 20px 40px rgba(0,0,0,0.1)"
    })

    card.addEventListener("mouseleave", function () {
      this.style.boxShadow = "0 4px 6px rgba(0,0,0,0.1)"
    })
  })
})

// Add CSS for ripple effect
const style = document.createElement("style")
style.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255,255,255,0.3);
        transform: scale(0);
        animation: ripple 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`
document.head.appendChild(style)
