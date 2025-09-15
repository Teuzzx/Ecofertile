// Agendamento Form Handler
document.addEventListener("DOMContentLoaded", () => {
  initializeForm()
  setupEventListeners()
  setMinDate()
})

let currentStep = 1
const totalSteps = 3

// Initialize form
function initializeForm() {
  // Check if there's a pre-selected address from the main page
  const selectedAddress = localStorage.getItem("selectedAddress")
  if (selectedAddress) {
    // Parse and fill address fields
    fillAddressFromStorage(selectedAddress)
    localStorage.removeItem("selectedAddress")
  }
}

// Setup event listeners
function setupEventListeners() {
  // Step navigation
  document.querySelectorAll(".next-step").forEach((btn) => {
    btn.addEventListener("click", nextStep)
  })

  document.querySelectorAll(".prev-step").forEach((btn) => {
    btn.addEventListener("click", prevStep)
  })

  // CEP search
  const searchCepBtn = document.querySelector(".search-cep-btn")
  const cepInput = document.getElementById("cep")

  if (searchCepBtn) {
    searchCepBtn.addEventListener("click", searchCEP)
  }

  if (cepInput) {
    cepInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        e.preventDefault()
        searchCEP()
      }
    })

    // Format CEP input
    cepInput.addEventListener("input", formatCEP)
  }

  // Phone formatting
  const phoneInput = document.getElementById("telefone")
  if (phoneInput) {
    phoneInput.addEventListener("input", formatPhone)
  }

  // Form submission
  const form = document.getElementById("agendamento-form")
  if (form) {
    form.addEventListener("submit", handleFormSubmission)
  }
}

// Set minimum date to today
function setMinDate() {
  const dateInput = document.getElementById("data")
  if (dateInput) {
    const today = new Date()
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)
    dateInput.min = tomorrow.toISOString().split("T")[0]
  }
}

// Fill address from localStorage
function fillAddressFromStorage(addressString) {
  // This is a simplified parser - in a real app you'd have more robust parsing
  const parts = addressString.split(", ")
  if (parts.length >= 3) {
    document.getElementById("rua").value = parts[0] || ""
    document.getElementById("bairro").value = parts[1] || ""
    document.getElementById("cidade").value = parts[2] || ""
  }
}

// Format CEP input
function formatCEP(e) {
  let value = e.target.value.replace(/\D/g, "")
  if (value.length > 5) {
    value = value.replace(/^(\d{5})(\d)/, "$1-$2")
  }
  e.target.value = value
}

// Format phone input
function formatPhone(e) {
  let value = e.target.value.replace(/\D/g, "")
  if (value.length > 10) {
    value = value.replace(/^(\d{2})(\d{5})(\d{4})/, "($1) $2-$3")
  } else if (value.length > 6) {
    value = value.replace(/^(\d{2})(\d{4})(\d)/, "($1) $2-$3")
  } else if (value.length > 2) {
    value = value.replace(/^(\d{2})(\d)/, "($1) $2")
  }
  e.target.value = value
}

// Search CEP
async function searchCEP() {
  const cepInput = document.getElementById("cep")
  const cep = cepInput.value.replace(/\D/g, "")

  if (cep.length !== 8) {
    showNotification("Por favor, digite um CEP válido com 8 dígitos.", "error")
    return
  }

  // Show loading state
  const searchBtn = document.querySelector(".search-cep-btn")
  const originalContent = searchBtn.innerHTML
  searchBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>'
  searchBtn.disabled = true

  try {
    const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`)
    const data = await response.json()

    if (data.erro) {
      throw new Error("CEP não encontrado")
    }

    // Fill address fields
    document.getElementById("rua").value = data.logradouro || ""
    document.getElementById("bairro").value = data.bairro || ""
    document.getElementById("cidade").value = data.localidade || ""

    showNotification("Endereço encontrado com sucesso!", "success")
  } catch (error) {
    showNotification("Erro ao buscar CEP: " + error.message, "error")
  } finally {
    searchBtn.innerHTML = originalContent
    searchBtn.disabled = false
  }
}

// Next step
function nextStep() {
  if (validateCurrentStep()) {
    if (currentStep < totalSteps) {
      currentStep++
      updateStepDisplay()

      if (currentStep === 3) {
        updateConfirmation()
      }
    }
  }
}

// Previous step
function prevStep() {
  if (currentStep > 1) {
    currentStep--
    updateStepDisplay()
  }
}

// Update step display
function updateStepDisplay() {
  // Update progress steps
  document.querySelectorAll(".step").forEach((step, index) => {
    const stepNumber = index + 1
    step.classList.remove("active", "completed")

    if (stepNumber === currentStep) {
      step.classList.add("active")
    } else if (stepNumber < currentStep) {
      step.classList.add("completed")
    }
  })

  // Update form steps
  document.querySelectorAll(".form-step").forEach((step, index) => {
    const stepNumber = index + 1
    step.classList.remove("active")

    if (stepNumber === currentStep) {
      step.classList.add("active")
    }
  })

  // Scroll to top
  window.scrollTo({ top: 0, behavior: "smooth" })
}

// Validate current step
function validateCurrentStep() {
  const currentFormStep = document.querySelector(`.form-step[data-step="${currentStep}"]`)
  const requiredFields = currentFormStep.querySelectorAll("[required]")

  for (const field of requiredFields) {
    if (!field.value.trim()) {
      field.focus()
      showNotification(`Por favor, preencha o campo: ${field.previousElementSibling.textContent}`, "error")
      return false
    }
  }

  // Additional validations
  if (currentStep === 1) {
    const cep = document.getElementById("cep").value.replace(/\D/g, "")
    if (cep.length !== 8) {
      showNotification("Por favor, digite um CEP válido.", "error")
      return false
    }
  }

  if (currentStep === 2) {
    const phone = document.getElementById("telefone").value.replace(/\D/g, "")
    if (phone.length < 10) {
      showNotification("Por favor, digite um telefone válido.", "error")
      return false
    }

    const date = new Date(document.getElementById("data").value)
    const today = new Date()
    if (date <= today) {
      showNotification("Por favor, selecione uma data futura.", "error")
      return false
    }
  }

  return true
}

// Update confirmation
function updateConfirmation() {
  // Address confirmation
  const enderecoDiv = document.getElementById("endereco-confirmacao")
  const rua = document.getElementById("rua").value
  const numero = document.getElementById("numero").value
  const bairro = document.getElementById("bairro").value
  const cidade = document.getElementById("cidade").value
  const complemento = document.getElementById("complemento").value

  enderecoDiv.innerHTML = `
        <p><strong>Endereço:</strong> ${rua}, ${numero}</p>
        <p><strong>Bairro:</strong> ${bairro}</p>
        <p><strong>Cidade:</strong> ${cidade}</p>
        ${complemento ? `<p><strong>Complemento:</strong> ${complemento}</p>` : ""}
    `

  // Personal data confirmation
  const dadosDiv = document.getElementById("dados-confirmacao")
  const nome = document.getElementById("nome").value
  const telefone = document.getElementById("telefone").value

  dadosDiv.innerHTML = `
        <p><strong>Nome:</strong> ${nome}</p>
        <p><strong>Telefone:</strong> ${telefone}</p>
    `

  // Collection details confirmation
  const coletaDiv = document.getElementById("coleta-confirmacao")
  const data = document.getElementById("data").value
  const periodo = document.getElementById("periodo").value
  const tipoResiduo = document.getElementById("tipo-residuo").value
  const quantidade = document.getElementById("quantidade").value
  const observacoes = document.getElementById("observacoes").value

  const dataFormatted = new Date(data).toLocaleDateString("pt-BR")
  const periodoText = {
    manha: "Manhã (08:00 - 12:00)",
    tarde: "Tarde (13:00 - 17:00)",
    noite: "Noite (18:00 - 20:00)",
  }

  const tipoResiduoText = {
    "organico-domestico": "Resíduos Orgânicos Domésticos",
    "podas-jardim": "Podas de Jardim",
    "folhas-secas": "Folhas Secas",
    "restos-comida": "Restos de Comida",
    misto: "Material Misto",
  }

  coletaDiv.innerHTML = `
        <p><strong>Data:</strong> ${dataFormatted}</p>
        <p><strong>Período:</strong> ${periodoText[periodo]}</p>
        <p><strong>Tipo de Resíduo:</strong> ${tipoResiduoText[tipoResiduo]}</p>
        <p><strong>Quantidade:</strong> ${quantidade}kg</p>
        ${observacoes ? `<p><strong>Observações:</strong> ${observacoes}</p>` : ""}
    `
}

// Handle form submission
function handleFormSubmission(e) {
  e.preventDefault()

  // Check terms acceptance
  const termsCheckbox = document.getElementById("aceitar-termos")
  if (!termsCheckbox.checked) {
    showNotification("Por favor, aceite os termos e condições.", "error")
    return
  }

  // Show loading state
  const submitBtn = e.target.querySelector('button[type="submit"]')
  const originalContent = submitBtn.innerHTML
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processando...'
  submitBtn.disabled = true

  // Simulate form submission
  setTimeout(() => {
    showSuccessModal()
    submitBtn.innerHTML = originalContent
    submitBtn.disabled = false
  }, 2000)
}

// Show success modal
function showSuccessModal() {
  const modal = document.getElementById("success-modal")
  const data = document.getElementById("data").value
  const periodo = document.getElementById("periodo").value

  // Update success details
  const dataFormatted = new Date(data).toLocaleDateString("pt-BR")
  const periodoText = {
    manha: "Manhã (08:00 - 12:00)",
    tarde: "Tarde (13:00 - 17:00)",
    noite: "Noite (18:00 - 20:00)",
  }

  document.getElementById("success-date").textContent = dataFormatted
  document.getElementById("success-time").textContent = periodoText[periodo]

  // Setup WhatsApp button
  const whatsappBtn = document.getElementById("whatsapp-btn")
  whatsappBtn.onclick = () => {
    sendWhatsAppConfirmation()
  }

  modal.classList.add("show")
}

// Close success modal
function closeSuccessModal() {
  const modal = document.getElementById("success-modal")
  modal.classList.remove("show")

  // Redirect to home page
  setTimeout(() => {
    window.location.href = "index.html"
  }, 500)
}

// Send WhatsApp confirmation
function sendWhatsAppConfirmation() {
  const nome = document.getElementById("nome").value
  const endereco = `${document.getElementById("rua").value}, ${document.getElementById("numero").value}`
  const data = new Date(document.getElementById("data").value).toLocaleDateString("pt-BR")
  const periodo = document.getElementById("periodo").value
  const quantidade = document.getElementById("quantidade").value

  const periodoText = {
    manha: "Manhã (08:00 - 12:00)",
    tarde: "Tarde (13:00 - 17:00)",
    noite: "Noite (18:00 - 20:00)",
  }

  const message = `🌱 *AGENDAMENTO ECOFERTILE* 🌱

Olá! Gostaria de confirmar meu agendamento de coleta:

👤 *Nome:* ${nome}
📍 *Endereço:* ${endereco}
📅 *Data:* ${data}
⏰ *Período:* ${periodoText[periodo]}
⚖️ *Quantidade:* ${quantidade}kg

Por favor, confirmem o agendamento. Obrigado!`

  const phoneNumber = "5511999999999" // Replace with actual WhatsApp number
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`

  window.open(whatsappUrl, "_blank")
}

// Show notification
function showNotification(message, type = "info") {
  // Remove existing notifications
  const existingNotification = document.querySelector(".notification")
  if (existingNotification) {
    existingNotification.remove()
  }

  // Create notification element
  const notification = document.createElement("div")
  notification.className = `notification ${type}`

  const colors = {
    success: "#28a745",
    error: "#dc3545",
    warning: "#ffc107",
    info: "#17a2b8",
  }

  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${colors[type] || colors.info};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        font-weight: 500;
        max-width: 300px;
        animation: slideInRight 0.3s ease;
    `

  notification.textContent = message

  // Add to page
  document.body.appendChild(notification)

  // Auto remove after 5 seconds
  setTimeout(() => {
    notification.style.animation = "slideOutRight 0.3s ease"
    setTimeout(() => {
      notification.remove()
    }, 300)
  }, 5000)
}

// Add notification animations
const notificationStyle = document.createElement("style")
notificationStyle.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100%);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100%);
        }
    }
`
document.head.appendChild(notificationStyle)

// Keyboard shortcuts
document.addEventListener("keydown", (e) => {
  // Enter to go to next step (if not in textarea)
  if (e.key === "Enter" && e.target.tagName !== "TEXTAREA") {
    const nextBtn = document.querySelector(".form-step.active .next-step")
    if (nextBtn) {
      e.preventDefault()
      nextBtn.click()
    }
  }

  // Escape to go to previous step
  if (e.key === "Escape" && currentStep > 1) {
    const prevBtn = document.querySelector(".form-step.active .prev-step")
    if (prevBtn) {
      prevBtn.click()
    }
  }
})

// Export functions for global access
window.closeSuccessModal = closeSuccessModal
