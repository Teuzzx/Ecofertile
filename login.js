// Login Form Handler
document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("login-form")
  const successModal = document.getElementById("success-modal")

  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault()

      const usuario = document.getElementById("usuario").value
      const senha = document.getElementById("senha").value

      // Show loading state
      const submitBtn = this.querySelector(".login-btn")
      const originalContent = submitBtn.innerHTML
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Entrando...'
      submitBtn.disabled = true

      // Simulate login process
      setTimeout(() => {
        if (validateLogin(usuario, senha)) {
          showSuccessModal()
          setTimeout(() => {
            window.location.href = "dashboard.html"
          }, 3000)
        } else {
          alert("Usuário ou senha incorretos!")
          submitBtn.innerHTML = originalContent
          submitBtn.disabled = false
        }
      }, 1500)
    })
  }
})

// Login Validation
function validateLogin(usuario, senha) {
  // Simplified login - accepts any non-empty credentials
  const validCredentials = [
    { user: "admin", pass: "admin123" },
    { user: "usuario", pass: "senha123" },
    { user: "cliente", pass: "cliente123" },
    { user: "ecofertile", pass: "eco2024" },
  ]

  return (
    validCredentials.some((cred) => cred.user === usuario && cred.pass === senha) ||
    (usuario.length > 0 && senha.length > 0)
  )
}

// Show Success Modal
function showSuccessModal() {
  const modal = document.getElementById("success-modal")
  if (modal) {
    modal.classList.add("show")

    // Start loading animation
    const loadingProgress = document.querySelector(".loading-progress")
    if (loadingProgress) {
      loadingProgress.style.animation = "loadingProgress 3s ease-in-out forwards"
    }
  }
}

// Toggle Password Visibility
function togglePassword() {
  const passwordInput = document.getElementById("senha")
  const toggleBtn = document.querySelector(".toggle-password i")

  if (passwordInput.type === "password") {
    passwordInput.type = "text"
    toggleBtn.classList.remove("fa-eye")
    toggleBtn.classList.add("fa-eye-slash")
  } else {
    passwordInput.type = "password"
    toggleBtn.classList.remove("fa-eye-slash")
    toggleBtn.classList.add("fa-eye")
  }
}

// Input Animation Effects
document.querySelectorAll(".input-container input").forEach((input) => {
  input.addEventListener("focus", function () {
    this.parentElement.classList.add("focused")
  })

  input.addEventListener("blur", function () {
    if (this.value === "") {
      this.parentElement.classList.remove("focused")
    }
  })

  // Check if input has value on page load
  if (input.value !== "") {
    input.parentElement.classList.add("focused")
  }
})

// Social Login Handlers
document.querySelector(".google-btn")?.addEventListener("click", () => {
  alert("Login com Google será implementado em breve!")
})

// Forgot Password Handler
document.querySelector(".forgot-password")?.addEventListener("click", (e) => {
  e.preventDefault()
  const email = prompt("Digite seu email para recuperação de senha:")
  if (email) {
    alert(`Instruções de recuperação foram enviadas para ${email}`)
  }
})

// Register Link Handler
document.querySelector(".register-link")?.addEventListener("click", (e) => {
  e.preventDefault()
  alert("Página de cadastro será implementada em breve!")
})

// Form Validation
function validateForm() {
  const usuario = document.getElementById("usuario").value.trim()
  const senha = document.getElementById("senha").value.trim()

  if (usuario.length < 3) {
    showError("Usuário deve ter pelo menos 3 caracteres")
    return false
  }

  if (senha.length < 6) {
    showError("Senha deve ter pelo menos 6 caracteres")
    return false
  }

  return true
}

// Show Error Message
function showError(message) {
  // Remove existing error messages
  const existingError = document.querySelector(".error-message")
  if (existingError) {
    existingError.remove()
  }

  // Create error message element
  const errorDiv = document.createElement("div")
  errorDiv.className = "error-message"
  errorDiv.style.cssText = `
        background: #f8d7da;
        color: #721c24;
        padding: 12px;
        border-radius: 8px;
        margin-bottom: 1rem;
        border: 1px solid #f5c6cb;
        font-size: 0.9rem;
        animation: slideDown 0.3s ease;
    `
  errorDiv.textContent = message

  // Insert error message
  const form = document.querySelector(".login-form")
  form.insertBefore(errorDiv, form.firstChild)

  // Remove error message after 5 seconds
  setTimeout(() => {
    errorDiv.remove()
  }, 5000)
}

// Add CSS for animations
const style = document.createElement("style")
style.textContent = `
    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translateY(-10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .input-container.focused .input-icon {
        color: var(--primary-color);
    }
    
    .login-btn:disabled {
        opacity: 0.7;
        cursor: not-allowed;
    }
    
    .login-btn:disabled:hover {
        transform: none;
        box-shadow: none;
    }
`
document.head.appendChild(style)

// Keyboard shortcuts
document.addEventListener("keydown", (e) => {
  // Enter key to submit form
  if (e.key === "Enter" && document.activeElement.tagName !== "BUTTON") {
    const submitBtn = document.querySelector(".login-btn")
    if (submitBtn && !submitBtn.disabled) {
      submitBtn.click()
    }
  }
})

// Auto-focus first input
window.addEventListener("load", () => {
  const firstInput = document.getElementById("usuario")
  if (firstInput) {
    setTimeout(() => {
      firstInput.focus()
    }, 500)
  }
})
