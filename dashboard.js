// Dashboard Initialization
document.addEventListener("DOMContentLoaded", () => {
  initializeMap()
  initializeSidebar()
  loadDashboardData()
  setupEventListeners()
})

// Import Leaflet library
const L = window.L

// Initialize Leaflet Map
let map
let markers = []

function initializeMap() {
  // Initialize the map
  map = L.map("world-map").setView([-23.5505, -46.6333], 10) // São Paulo coordinates

  // Add tile layer
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenStreetMap contributors",
  }).addTo(map)

  // Add sample collection points
  addSampleMarkers()

  // Map click handler for new collections
  map.on("click", (e) => {
    const lat = e.latlng.lat
    const lng = e.latlng.lng

    if (confirm("Deseja agendar uma coleta neste local?")) {
      addCollectionMarker(lat, lng, "Nova Coleta", "scheduled")
    }
  })
}

// Add sample markers to the map
function addSampleMarkers() {
  const sampleLocations = [
    { lat: -23.5505, lng: -46.6333, title: "Coleta Centro", status: "completed" },
    { lat: -23.5615, lng: -46.6565, title: "Coleta Vila Madalena", status: "in-progress" },
    { lat: -23.5475, lng: -46.6361, title: "Coleta Liberdade", status: "scheduled" },
    { lat: -23.5558, lng: -46.6396, title: "Coleta Bela Vista", status: "completed" },
    { lat: -23.5489, lng: -46.6388, title: "Coleta República", status: "scheduled" },
    { lat: -23.552, lng: -46.642, title: "Coleta Palmeiras - Não Coletada", status: "uncollected" },
    { lat: -23.558, lng: -46.648, title: "Coleta Faria Lima - Não Coletada", status: "uncollected" },
    { lat: -23.545, lng: -46.635, title: "Coleta Augusta - Não Coletada", status: "uncollected" },
  ]

  sampleLocations.forEach((location) => {
    addCollectionMarker(location.lat, location.lng, location.title, location.status)
  })
}

// Add collection marker to map
function addCollectionMarker(lat, lng, title, status) {
  let iconColor
  switch (status) {
    case "scheduled":
      iconColor = "#ffc107" // yellow
      break
    case "in-progress":
      iconColor = "#17a2b8" // blue
      break
    case "completed":
      iconColor = "#28a745" // green
      break
    case "uncollected":
      iconColor = "#dc3545" // red
      break
    default:
      iconColor = "#6c757d" // gray
  }

  const marker = L.circleMarker([lat, lng], {
    color: iconColor,
    fillColor: iconColor,
    fillOpacity: 0.8,
    radius: 8,
  }).addTo(map)

  marker.bindPopup(`
        <div style="text-align: center;">
            <h4>${title}</h4>
            <p>Status: <strong>${getStatusText(status)}</strong></p>
            <button onclick="viewCollectionDetails('${title}')" style="background: var(--primary-color); color: white; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer;">
                Ver Detalhes
            </button>
        </div>
    `)

  markers.push(marker)
}

// Get status text in Portuguese
function getStatusText(status) {
  const statusMap = {
    scheduled: "Agendada",
    "in-progress": "Em Andamento",
    completed: "Concluída",
    uncollected: "Não Coletada",
  }
  return statusMap[status] || "Desconhecido"
}

// View collection details
function viewCollectionDetails(title) {
  alert(`Detalhes da coleta: ${title}\n\nEsta funcionalidade será implementada em breve!`)
}

// Refresh map
function refreshMap() {
  // Clear existing markers
  markers.forEach((marker) => {
    map.removeLayer(marker)
  })
  markers = []

  // Add updated markers
  addSampleMarkers()

  // Show success message
  showNotification("Mapa atualizado com sucesso!", "success")
}

// Initialize Sidebar
function initializeSidebar() {
  const sidebarToggle = document.querySelector(".sidebar-toggle")
  const sidebar = document.querySelector(".sidebar")

  if (sidebarToggle) {
    sidebarToggle.addEventListener("click", () => {
      sidebar.classList.toggle("open")
    })
  }

  // Close sidebar when clicking outside on mobile
  document.addEventListener("click", (e) => {
    if (window.innerWidth <= 768) {
      if (!sidebar.contains(e.target) && !sidebarToggle.contains(e.target)) {
        sidebar.classList.remove("open")
      }
    }
  })
}

// Load Dashboard Data
function loadDashboardData() {
  // Simulate loading dashboard statistics
  animateStatNumbers()
  loadRecentActivities()
}

// Animate stat numbers
function animateStatNumbers() {
  const statNumbers = document.querySelectorAll(".stat-info h3")

  statNumbers.forEach((stat, index) => {
    const finalValue = Number.parseInt(stat.textContent)
    let currentValue = 0
    const increment = finalValue / 50

    const timer = setInterval(() => {
      currentValue += increment
      if (currentValue >= finalValue) {
        stat.textContent =
          finalValue + (stat.textContent.includes("kg") ? "kg" : stat.textContent.includes("R$") ? "" : "")
        clearInterval(timer)
      } else {
        const displayValue = Math.floor(currentValue)
        stat.textContent =
          displayValue + (stat.textContent.includes("kg") ? "kg" : stat.textContent.includes("R$") ? "" : "")
      }
    }, 50)
  })
}

// Load recent activities
function loadRecentActivities() {
  // Activities are already in HTML, but we can add real-time updates here
  const activities = document.querySelectorAll(".activity-item")

  activities.forEach((activity, index) => {
    setTimeout(() => {
      activity.style.opacity = "0"
      activity.style.transform = "translateX(-20px)"

      setTimeout(() => {
        activity.style.transition = "all 0.3s ease"
        activity.style.opacity = "1"
        activity.style.transform = "translateX(0)"
      }, 100)
    }, index * 200)
  })
}

// Setup Event Listeners
function setupEventListeners() {
  // Navigation links
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault()

      // Remove active class from all nav items
      document.querySelectorAll(".nav-item").forEach((item) => {
        item.classList.remove("active")
      })

      // Add active class to clicked item
      this.parentElement.classList.add("active")

      // Handle navigation (placeholder)
      const section = this.getAttribute("href").substring(1)
      showSection(section)
    })
  })

  // Notification button
  const notificationBtn = document.querySelector(".notification-btn")
  if (notificationBtn) {
    notificationBtn.addEventListener("click", () => {
      showNotifications()
    })
  }
}

// Show section (placeholder for SPA functionality)
function showSection(section) {
  console.log(`Navigating to section: ${section}`)
  // In a real application, this would show/hide different sections
  showNotification(`Navegando para: ${section}`, "info")
}

// Show notifications
function showNotifications() {
  const notifications = [
    "Nova coleta agendada para amanhã",
    "Relatório mensal disponível",
    "Atualização do sistema concluída",
  ]

  const notificationList = notifications.map((notif) => `• ${notif}`).join("\n")
  alert(`Notificações:\n\n${notificationList}`)
}

// Show Schedule Modal
function showScheduleModal() {
  const modal = document.getElementById("schedule-modal")
  if (modal) {
    modal.classList.add("show")

    // Set minimum date to today
    const dateInput = document.getElementById("data")
    if (dateInput) {
      const today = new Date().toISOString().split("T")[0]
      dateInput.min = today
      dateInput.value = today
    }

    // Set default time
    const timeInput = document.getElementById("hora")
    if (timeInput) {
      timeInput.value = "09:00"
    }
  }
}

// Close Schedule Modal
function closeScheduleModal() {
  const modal = document.getElementById("schedule-modal")
  if (modal) {
    modal.classList.remove("show")

    // Reset form
    const form = document.getElementById("schedule-form")
    if (form) {
      form.reset()
    }
  }
}

// Handle Schedule Form Submission
document.getElementById("schedule-form")?.addEventListener("submit", function (e) {
  e.preventDefault()

  const formData = new FormData(this)
  const data = Object.fromEntries(formData)

  // Validate form
  if (!validateScheduleForm(data)) {
    return
  }

  // Show loading state
  const submitBtn = this.querySelector('button[type="submit"]')
  const originalContent = submitBtn.innerHTML
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Agendando...'
  submitBtn.disabled = true

  // Simulate API call
  setTimeout(() => {
    // Add marker to map if address can be geocoded
    geocodeAddress(data.endereco).then((coords) => {
      if (coords) {
        addCollectionMarker(coords.lat, coords.lng, `Coleta - ${data.endereco}`, "scheduled")
      }
    })

    // Show success message
    showNotification("Coleta agendada com sucesso!", "success")

    // Close modal
    closeScheduleModal()

    // Reset button
    submitBtn.innerHTML = originalContent
    submitBtn.disabled = false

    // Add to activities list
    addNewActivity(data)
  }, 2000)
})

// Validate schedule form
function validateScheduleForm(data) {
  if (!data.endereco || data.endereco.length < 10) {
    showNotification("Por favor, digite um endereço completo", "error")
    return false
  }

  if (!data.data || !data.hora) {
    showNotification("Por favor, selecione data e horário", "error")
    return false
  }

  if (!data["tipo-material"]) {
    showNotification("Por favor, selecione o tipo de material", "error")
    return false
  }

  if (!data.quantidade || data.quantidade < 1) {
    showNotification("Por favor, informe a quantidade estimada", "error")
    return false
  }

  return true
}

// Geocode address (simplified)
async function geocodeAddress(address) {
  try {
    // In a real application, you would use a geocoding service
    // For demo purposes, return random coordinates near São Paulo
    const baseLatitude = -23.5505
    const baseLongitude = -46.6333
    const randomLat = baseLatitude + (Math.random() - 0.5) * 0.1
    const randomLng = baseLongitude + (Math.random() - 0.5) * 0.1

    return {
      lat: randomLat,
      lng: randomLng,
    }
  } catch (error) {
    console.error("Geocoding error:", error)
    return null
  }
}

// Add new activity to the list
function addNewActivity(data) {
  const activitiesList = document.querySelector(".activities-list")
  if (!activitiesList) return

  const activityItem = document.createElement("div")
  activityItem.className = "activity-item"
  activityItem.style.opacity = "0"
  activityItem.style.transform = "translateX(-20px)"

  const formattedDate = new Date(data.data + "T" + data.hora).toLocaleString("pt-BR")

  activityItem.innerHTML = `
        <div class="activity-icon scheduled">
            <i class="fas fa-calendar"></i>
        </div>
        <div class="activity-info">
            <h4>Nova coleta agendada - ${data.endereco}</h4>
            <p>Tipo: ${data["tipo-material"]} | Quantidade: ${data.quantidade}kg</p>
            <span class="activity-time">Agendada para: ${formattedDate}</span>
        </div>
    `

  // Insert at the beginning of the list
  activitiesList.insertBefore(activityItem, activitiesList.firstChild)

  // Animate in
  setTimeout(() => {
    activityItem.style.transition = "all 0.3s ease"
    activityItem.style.opacity = "1"
    activityItem.style.transform = "translateX(0)"
  }, 100)

  // Remove oldest activity if more than 5
  const activities = activitiesList.querySelectorAll(".activity-item")
  if (activities.length > 5) {
    activities[activities.length - 1].remove()
  }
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

// Real-time updates simulation
function startRealTimeUpdates() {
  setInterval(() => {
    // Simulate random updates
    if (Math.random() > 0.7) {
      updateRandomStat()
    }
  }, 30000) // Every 30 seconds
}

// Update random statistic
function updateRandomStat() {
  const statNumbers = document.querySelectorAll(".stat-info h3")
  if (statNumbers.length === 0) return

  const randomStat = statNumbers[Math.floor(Math.random() * statNumbers.length)]
  const currentValue = Number.parseInt(randomStat.textContent)
  const newValue = currentValue + Math.floor(Math.random() * 5) + 1

  // Animate the change
  randomStat.style.transform = "scale(1.1)"
  randomStat.style.color = "var(--primary-color)"

  setTimeout(() => {
    randomStat.textContent =
      newValue + (randomStat.textContent.includes("kg") ? "kg" : randomStat.textContent.includes("R$") ? "" : "")

    setTimeout(() => {
      randomStat.style.transform = "scale(1)"
      randomStat.style.color = ""
    }, 200)
  }, 200)
}

// Initialize real-time updates
setTimeout(startRealTimeUpdates, 5000)

// Handle window resize
window.addEventListener("resize", () => {
  if (map) {
    setTimeout(() => {
      map.invalidateSize()
    }, 100)
  }
})

// Keyboard shortcuts
document.addEventListener("keydown", (e) => {
  // Ctrl/Cmd + N for new collection
  if ((e.ctrlKey || e.metaKey) && e.key === "n") {
    e.preventDefault()
    showScheduleModal()
  }

  // Escape to close modals
  if (e.key === "Escape") {
    closeScheduleModal()
  }
})

// Refresh uncollected items
function refreshUncollectedItems() {
  showNotification("Lista de itens não coletados atualizada!", "success")
}

// Schedule retry collection for selected items
function scheduleRetryCollection() {
  const selectedItems = document.querySelectorAll(".uncollected-select:checked")

  if (selectedItems.length === 0) {
    showNotification("Selecione pelo menos um item para reagendar", "warning")
    return
  }

  showNotification(`${selectedItems.length} item(ns) reagendado(s) com sucesso!`, "success")

  // Uncheck selected items
  selectedItems.forEach((item) => {
    item.checked = false
  })
}

// Contact client
function contactClient(itemId) {
  const clientNumbers = {
    "uncollected-1": "(11) 99999-1234",
    "uncollected-2": "(11) 99999-5678",
    "uncollected-3": "(11) 99999-9012",
  }

  const number = clientNumbers[itemId] || "(11) 99999-0000"

  if (confirm(`Deseja entrar em contato com o cliente?\nTelefone: ${number}`)) {
    showNotification("Redirecionando para WhatsApp...", "info")
    // In a real app, this would open WhatsApp or make a call
    setTimeout(() => {
      window.open(`https://wa.me/55${number.replace(/\D/g, "")}`, "_blank")
    }, 1000)
  }
}

// Reschedule collection
function rescheduleCollection(itemId) {
  if (confirm("Deseja reagendar esta coleta?")) {
    showScheduleModal()
    showNotification("Preencha os dados para reagendar a coleta", "info")
  }
}

// Cancel collection
function cancelCollection(itemId) {
  if (confirm("Tem certeza que deseja cancelar esta coleta?\nEsta ação não pode ser desfeita.")) {
    const item = document.getElementById(itemId).closest(".uncollected-item")

    // Animate removal
    item.style.transition = "all 0.3s ease"
    item.style.opacity = "0"
    item.style.transform = "translateX(-100%)"

    setTimeout(() => {
      item.remove()
      showNotification("Coleta cancelada com sucesso", "success")

      // Update counter
      updateUncollectedCounter()
    }, 300)
  }
}

// Update uncollected counter
function updateUncollectedCounter() {
  const uncollectedItems = document.querySelectorAll(".uncollected-item").length
  const counterElement = document.querySelector(".stat-card:nth-child(3) .stat-info h3")

  if (counterElement) {
    counterElement.textContent = uncollectedItems.toString()
  }
}

// Export functions for global access
window.showScheduleModal = showScheduleModal
window.closeScheduleModal = closeScheduleModal
window.refreshMap = refreshMap
window.viewCollectionDetails = viewCollectionDetails
window.refreshUncollectedItems = refreshUncollectedItems
window.scheduleRetryCollection = scheduleRetryCollection
window.contactClient = contactClient
window.rescheduleCollection = rescheduleCollection
window.cancelCollection = cancelCollection
