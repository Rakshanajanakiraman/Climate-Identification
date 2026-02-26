// ====================================
// AgroShield - Main JavaScript
// ====================================

// Language translations
const translations = {
    en: {
        'Home': 'Home',
        'Alerts': 'Alerts',
        'Crop Advisory': 'Crop Advisory',
        'Chatbot': 'Chatbot',
        'About': 'About',
    },
    hi: {
        'Home': 'होम',
        'Alerts': 'अलर्ट',
        'Crop Advisory': 'फसल सलाह',
        'Chatbot': 'चैटबॉट',
        'About': 'के बारे में',
    },
    ta: {
        'Home': 'முகப்பு',
        'Alerts': 'அலர्ट்',
        'Crop Advisory': 'பயிர் ஆலோசனை',
        'Chatbot': 'சாட்பாட்',
        'About': 'பற்றி',
    }
};

// Alert data
const alertsData = [
    {
        id: 1,
        type: 'rain',
        title: 'Heavy Rain Alert',
        severity: 'critical',
        village: 'village1',
        temperature: 28,
        humidity: 89,
        rainfall: 95,
        description: 'Heavy rainfall expected in next 4 hours.',
        recommendation: 'Stop irrigation immediately. Do not apply any fertilizers.',
        icon: '⛈️',
        affectedCrops: ['Rice', 'Wheat', 'Maize']
    },
    {
        id: 2,
        type: 'humidity',
        title: 'High Humidity Alert',
        severity: 'warning',
        village: 'village1',
        temperature: 32,
        humidity: 82,
        rainfall: 75,
        description: 'High humidity conditions detected. Pest activity likely.',
        recommendation: 'Monitor for fungal diseases. Apply preventive fungicide if needed.',
        icon: '💨',
        affectedCrops: ['Cotton', 'Groundnut', 'Rice']
    },
    {
        id: 3,
        type: 'heat',
        title: 'Heat Alert',
        severity: 'warning',
        village: 'village2',
        temperature: 42,
        humidity: 45,
        rainfall: 10,
        description: 'Extreme heat conditions. Drought risk.',
        recommendation: 'Increase irrigation frequency. Use mulching to retain soil moisture.',
        icon: '🔥',
        affectedCrops: ['Groundnut', 'Sugarcane']
    },
    {
        id: 4,
        type: 'wind',
        title: 'Strong Wind Warning',
        severity: 'warning',
        village: 'village2',
        temperature: 31,
        humidity: 65,
        rainfall: 20,
        description: 'Strong winds expected (35-45 km/h).',
        recommendation: 'Support tall crops. Protect delicate plants. Reduce pesticide spraying.',
        icon: '💨',
        affectedCrops: ['Cotton', 'Sugarcane', 'Maize']
    },
    {
        id: 5,
        type: 'flood',
        title: 'Flood Risk Advisory',
        severity: 'advisory',
        village: 'village3',
        temperature: 26,
        humidity: 88,
        rainfall: 90,
        description: 'Heavy rainfall combined with poor drainage. Flood risk in low-lying areas.',
        recommendation: 'Ensure proper drainage. Monitor water levels. Prepare emergency measures.',
        icon: '🌊',
        affectedCrops: ['Rice', 'Sugarcane']
    },
    {
        id: 6,
        type: 'moisture',
        title: 'Soil Moisture Alert',
        severity: 'advisory',
        village: 'village3',
        temperature: 35,
        humidity: 42,
        rainfall: 5,
        description: 'Low soil moisture detected.',
        recommendation: 'Increase irrigation. Check for crop stress signs.',
        icon: '💧',
        affectedCrops: ['Wheat', 'Groundnut', 'Maize']
    }
];

// Crop advisory data
const cropAdvisoryData = {
    rice: {
        name: 'Rice',
        icon: '🍚',
        tips: [
            {
                title: 'Water Management',
                description: 'During heavy rainfall, reduce irrigation as soil moisture increases. Maintain 5-10 cm water depth during growing season.',
                icon: '💧'
            },
            {
                title: 'Pest Management',
                description: 'In high humidity (>80%), monitor for brown plant hopper and blast disease. Apply recommended fungicides if needed.',
                icon: '🐛'
            },
            {
                title: 'Fertilization',
                description: 'Apply nitrogen in splits. Do NOT apply fertilizer during heavy rain - it will wash away and pollute groundwater.',
                icon: '🌱'
            },
            {
                title: 'Harvesting',
                description: 'Harvest when grain moisture is around 20-22%. Avoid harvesting during or immediately after heavy rain.',
                icon: '✂️'
            }
        ],
        waterNeeds: {
            normal: '5-10mm/day',
            hot: '8-12mm/day',
            rainy: 'Reduce by 40%',
            advisory: 'Based on current 82% humidity and expected rain: REDUCE IRRIGATION BY 40-50%'
        }
    },
    wheat: {
        name: 'Wheat',
        icon: '🌾',
        tips: [
            {
                title: 'Irrigation Schedule',
                description: 'Wheat requires less water than rice. In rainy season, reduce irrigation frequency significantly.',
                icon: '💧'
            },
            {
                title: 'Disease Prevention',
                description: 'High humidity increases rust and powdery mildew risk. Monitor crop closely and apply fungicides if symptoms appear.',
                icon: '🔬'
            },
            {
                title: 'Weed Management',
                description: 'Heavy rains increase weed growth. Use pre-emergent herbicides before planting.',
                icon: '🌿'
            },
            {
                title: 'Harvesting Timing',
                description: 'Harvest when crop turns golden and grains are hard. Avoid harvesting during wet conditions.',
                icon: '✂️'
            }
        ],
        waterNeeds: {
            normal: '3-5mm/day',
            hot: '5-7mm/day',
            rainy: 'Reduce by 50%',
            advisory: 'Based on current rainy season: REDUCE IRRIGATION BY 50%'
        }
    },
    groundnut: {
        name: 'Groundnut',
        icon: '🥜',
        tips: [
            {
                title: 'Water Stagnation',
                description: 'Groundnut is sensitive to water stagnation. Ensure proper drainage during heavy rains to prevent root rot.',
                icon: '🚫'
            },
            {
                title: 'Fungal Disease',
                description: 'High humidity promotes leaf spot and rust. Apply fungicides at 15-20 day intervals during rainy season.',
                icon: '🍄'
            },
            {
                title: 'Irrigation Reduction',
                description: 'During monsoon, rainfall might be sufficient. Reduce or stop irrigation to avoid disease.',
                icon: '💧'
            },
            {
                title: 'Harvest Precaution',
                description: 'Harvest when pod shells are hard and brown. Dry pods thoroughly to prevent aflatoxin contamination.',
                icon: '⚠️'
            }
        ],
        waterNeeds: {
            normal: '4-6mm/day',
            hot: '6-8mm/day',
            rainy: 'Reduce by 60-70%',
            advisory: 'Rainy season with 82% humidity: STOP IRRIGATION - Risk of root rot'
        }
    },
    cotton: {
        name: 'Cotton',
        icon: '☁️',
        tips: [
            {
                title: 'Fungicide Application',
                description: 'Apply fungicide BEFORE continuous cloudy weather to prevent leaf spot, boll rot, and anthracnose.',
                icon: '💉'
            },
            {
                title: 'Wind Protection',
                description: 'Strong winds can increase boll drop. Support tall plants if needed. Avoid pesticide spraying during high winds.',
                icon: '💨'
            },
            {
                title: 'Pest Monitoring',
                description: 'Monitor for pink bollworm and whiteflies, especially in warm, humid conditions.',
                icon: '🔍'
            },
            {
                title: 'Irrigation Management',
                description: 'Reduce irrigation during rainy season. Excessive moisture causes boll rot and fungal diseases.',
                icon: '💧'
            }
        ],
        waterNeeds: {
            normal: '6-8mm/day',
            hot: '8-10mm/day',
            rainy: 'Reduce by 50-60%',
            advisory: 'Current conditions (82% humidity): Apply fungicide and reduce irrigation by 50%'
        }
    },
    sugarcane: {
        name: 'Sugarcane',
        icon: '🎋',
        tips: [
            {
                title: 'Water Requirement',
                description: 'Sugarcane is water-intensive. During heavy rain, allow excess water to drain to prevent rot.',
                icon: '💧'
            },
            {
                title: 'Disease Management',
                description: 'Red rot and other diseases increase in high humidity. Ensure good drainage and ventilation.',
                icon: '🦠'
            },
            {
                title: 'Nutrient Leaching',
                description: 'Heavy rains cause nutrient leaching. Plan fertilizer application accordingly.',
                icon: '🌱'
            },
            {
                title: 'Harvesting',
                description: 'Harvest mature canes (12+ months). Process quickly after harvest to maintain sugar content.',
                icon: '✂️'
            }
        ],
        waterNeeds: {
            normal: '8-12mm/day',
            hot: '12-15mm/day',
            rainy: 'Ensure drainage, reduce supplementary irrigation',
            advisory: 'Rainy season: Ensure good drainage, avoid waterlogging'
        }
    },
    maize: {
        name: 'Maize',
        icon: '🌽',
        tips: [
            {
                title: 'Critical Growth Stage',
                description: 'Protect crop during flowering and grain-filling stages. Heavy rain or strong wind can reduce yield.',
                icon: '⚠️'
            },
            {
                title: 'Pest Management',
                description: 'High humidity increases borer and fungal disease risk. Apply protective treatments early.',
                icon: '🐛'
            },
            {
                title: 'Drainage',
                description: 'Ensure good drainage to prevent root rot and foot rot diseases.',
                icon: '💧'
            },
            {
                title: 'Harvesting Time',
                description: 'Harvest when kernel moisture is 15-18% for storage. Dry properly to prevent mold.',
                icon: '✂️'
            }
        ],
        waterNeeds: {
            normal: '5-8mm/day',
            hot: '8-10mm/day',
            rainy: 'Reduce by 40-50%',
            advisory: 'Current rainy season: Reduce irrigation by 40%, monitor for fungal diseases'
        }
    }
};

// Chatbot responses
const chatbotResponses = {
    fertilizer: {
        keywords: ['fertilizer', 'manure', 'nutrients', 'urea', 'npk'],
        responses: [
            'Based on the current weather (82% humidity and heavy rain expected), DO NOT apply fertilizer today. Heavy rain will wash away the fertilizers and cause pollution. Wait for dry conditions.',
            'The best time to apply fertilizer is after 2-3 days of rain when soil moisture is adequate but water is not stagnant.',
            'For your crop, use a balanced NPK fertilizer. Avoid nitrogen application during heavy rain.'
        ]
    },
    rain: {
        keywords: ['rain', 'rainfall', 'wet', 'weather', 'monsoon', 'storm'],
        responses: [
            'YES - Heavy rain is expected in the next 4 hours. Rainfall probability is 75-95%. Please reduce irrigation immediately and secure loose items in your field.',
            'Current weather shows high humidity (82%) and strong rain signals. A weather front is approaching from the northwest.',
            'Rain is good for water conservation. However, ensure proper drainage to prevent waterlogging and disease.'
        ]
    },
    water: {
        keywords: ['water', 'irrigation', 'drought', 'moisture', 'dried'],
        responses: [
            'Rice typically needs 5-10mm of water per day. Given current high humidity and expected rain, REDUCE irrigation by 40-50%.',
            'For groundnut with current weather (82% humidity), STOP irrigation to prevent root rot and fungal diseases.',
            'Check soil moisture before irrigating. Probe the soil 15cm deep - if it feels moist, skip irrigation.'
        ]
    },
    flood: {
        keywords: ['flood', 'flooding', 'water', 'drainage', 'stagnation'],
        responses: [
            'FLOOD RISK is moderate to high in low-lying areas. Ensure drainage channels are clear. Build bunds if necessary.',
            'If water stagnates in fields for more than 2-3 days, most crops will suffer. Flood damage is permanent for current season.',
            'Emergency measures: Install temporary drainage, remove excess water using pumps if available.'
        ]
    },
    pest: {
        keywords: ['pest', 'disease', 'insect', 'worm', 'bug', 'fungus', 'mold'],
        responses: [
            'High humidity (82%) increases pest and disease activity. Monitor crops closely for brown plant hopper, leaf spot, and fungal infections.',
            'Apply appropriate fungicide for your crop type BEFORE continuous cloudy weather. Cotton especially needs early fungicide application.',
            'Pests thrive in wet conditions. Maintain proper drainage and plant spacing for air circulation.'
        ]
    },
    harvest: {
        keywords: ['harvest', 'cut', 'reap', 'picking', 'ready'],
        responses: [
            'For rice: Harvest when grain moisture is 20-22%. Avoid harvesting during or immediately after heavy rain.',
            'Wheat should be harvested when it turns golden and grains are hard. Wait for dry weather.',
            'Cotton harvest depends on boll maturity. Do not harvest during rainy season - quality will suffer.'
        ]
    },
    temperature: {
        keywords: ['temperature', 'heat', 'cold', 'degree', 'hot', 'warm'],
        responses: [
            'Current temperature is 35°C with humidity at 82% - hot and humid conditions. Best time for field work is early morning.',
            'Heat combined with humidity creates stress. Ensure adequate irrigation but avoid waterlogging.',
            'Temperature forecast: Expect cooling after expected rainfall in next 4 hours.'
        ]
    },
    general: {
        keywords: ['hello', 'hi', 'help', 'advise', 'suggest', 'tell'],
        responses: [
            'Hello! I am your farming assistant. I can help you with weather alerts, irrigation advice, pest management, and crop recommendations. What would you like to know?',
            'You can ask me about: current weather, irrigation needs, pest management, crop care, or harvesting tips.',
            'Based on your village location, you are receiving hyper-local weather data. Ask me anything about farming!'
        ]
    }
};

// Initialize language on page load
document.addEventListener('DOMContentLoaded', function() {
    const savedLanguage = localStorage.getItem('agroLanguage') || 'en';
    changeLanguage(savedLanguage);
    
    // Set language selector
    const languageSelect = document.getElementById('languageSelect');
    if (languageSelect) {
        languageSelect.value = savedLanguage;
    }
});

// Change Language Function
function changeLanguage(lang) {
    localStorage.setItem('agroLanguage', lang);
    
    // Update all elements with data attributes
    const elements = document.querySelectorAll('[data-en]');
    
    elements.forEach(element => {
        const text = element.getAttribute(`data-${lang}`);
        if (text) {
            // Check if it's a button, input, or regular element
            if (element.tagName === 'BUTTON' || element.tagName === 'INPUT' || element.tagName === 'OPTION') {
                element.textContent = text;
                element.value = text;
            } else {
                element.textContent = text;
            }
        }
    });
    
    // Update select options display
    const languageSelect = document.getElementById('languageSelect');
    if (languageSelect) {
        languageSelect.value = lang;
    }
}

// ====================================
// ALERTS PAGE FUNCTIONS
// ====================================

function generateAlerts() {
    const container = document.getElementById('alertsContainer');
    if (!container) return;
    
    container.innerHTML = '';
    
    alertsData.forEach(alert => {
        const alertCard = createAlertCard(alert);
        container.appendChild(alertCard);
    });
}

function createAlertCard(alert) {
    const card = document.createElement('div');
    card.className = `col-md-6 col-lg-4 alert-item`;
    card.setAttribute('data-type', alert.type);
    card.setAttribute('data-severity', alert.severity);
    card.setAttribute('data-village', alert.village);
    
    const severityClass = `severity-${alert.severity}`;
    
    card.innerHTML = `
        <div class="card alert-card ${alert.type} h-100">
            <div class="card-body">
                <div class="mb-2">
                    <span class="alert-severity-badge ${severityClass}">${alert.severity.toUpperCase()}</span>
                </div>
                <h5 class="card-title mb-3">
                    <span style="font-size: 1.5rem;">${alert.icon}</span> ${alert.title}
                </h5>
                <p class="card-text mb-3">${alert.description}</p>
                
                <div class="weather-info mb-3 p-2 bg-light rounded" style="font-size: 0.9rem;">
                    <div class="d-flex justify-content-between mb-1">
                        <span>Temperature:</span>
                        <strong>${alert.temperature}°C</strong>
                    </div>
                    <div class="d-flex justify-content-between mb-1">
                        <span>Humidity:</span>
                        <strong>${alert.humidity}%</strong>
                    </div>
                    <div class="d-flex justify-content-between">
                        <span>Rainfall Prob:</span>
                        <strong>${alert.rainfall}%</strong>
                    </div>
                </div>
                
                <div class="alert alert-info py-2 mb-3" style="font-size: 0.85rem;">
                    <strong>Recommendation:</strong><br>
                    ${alert.recommendation}
                </div>
                
                <div class="mb-3">
                    <small><strong>Affected Crops:</strong></small>
                    <div class="mt-2">
                        ${alert.affectedCrops.map(crop => `<span class="badge bg-success me-1">${crop}</span>`).join('')}
                    </div>
                </div>
                
                <button class="btn btn-sm btn-success w-100" onclick="playVoiceAlert('${alert.title}. ${alert.description}. ${alert.recommendation}')">
                    🔊 Play Voice Alert
                </button>
            </div>
        </div>
    `;
    
    return card;
}

function filterAlerts(type = null) {
    const alertType = document.getElementById('alertFilter')?.value || 'all';
    const severity = document.getElementById('severityFilter')?.value || 'all';
    const village = document.getElementById('villageFilter')?.value || 'all';
    
    const items = document.querySelectorAll('.alert-item');
    
    items.forEach(item => {
        let show = true;
        
        if (alertType !== 'all' && item.getAttribute('data-type') !== alertType) show = false;
        if (severity !== 'all' && item.getAttribute('data-severity') !== severity) show = false;
        if (village !== 'all' && item.getAttribute('data-village') !== village) show = false;
        
        item.style.display = show ? 'block' : 'none';
    });
}

// ====================================
// VOICE ALERT FUNCTION
// ====================================

function playVoiceAlert(message) {
    // Use SpeechSynthesis API
    const utterance = new SpeechSynthesisUtterance(message);
    
    const currentLanguage = localStorage.getItem('agroLanguage') || 'en';
    
    // Set language for speech
    if (currentLanguage === 'hi') {
        utterance.lang = 'hi-IN';
        utterance.rate = 0.8;
    } else if (currentLanguage === 'ta') {
        utterance.lang = 'ta-IN';
        utterance.rate = 0.8;
    } else {
        utterance.lang = 'en-US';
        utterance.rate = 1;
    }
    
    utterance.pitch = 1;
    utterance.volume = 1;
    
    // Stop any ongoing speech
    if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
    }
    
    // Speak the message
    window.speechSynthesis.speak(utterance);
    
    // Visual feedback
    showToast('🔊 Alert played');
}

// ====================================
// ADVISORY PAGE FUNCTIONS
// ====================================

function displayAdvisory(cropType) {
    const content = document.getElementById('advisoryContent');
    if (!content || !cropType) return;
    
    const advisory = cropAdvisoryData[cropType];
    if (!advisory) return;
    
    let html = `
        <div class="col-lg-10 mx-auto">
            <h3 class="mb-4 text-success">${advisory.icon} ${advisory.name} Advisory</h3>
            
            <div class="row g-4 mb-5">
    `;
    
    advisory.tips.forEach(tip => {
        html += `
            <div class="col-md-6">
                <div class="card border-0 shadow h-100">
                    <div class="card-body">
                        <h5 class="card-title">${tip.icon} ${tip.title}</h5>
                        <p class="card-text">${tip.description}</p>
                    </div>
                </div>
            </div>
        `;
    });
    
    html += `
            </div>
            
            <div class="card border-0 shadow bg-light">
                <div class="card-body">
                    <h5 class="card-title text-success">💧 Water Requirement for ${advisory.name}</h5>
                    <div class="mt-3">
                        <div class="mb-3">
                            <small class="text-muted">Normal Conditions:</small>
                            <div class="badge bg-success">${advisory.waterNeeds.normal}</div>
                        </div>
                        <div class="mb-3">
                            <small class="text-muted">Hot/Dry Season:</small>
                            <div class="badge bg-warning">${advisory.waterNeeds.hot}</div>
                        </div>
                        <div class="mb-3">
                            <small class="text-muted">Rainy Season:</small>
                            <div class="badge bg-info">${advisory.waterNeeds.rainy}</div>
                        </div>
                        <div class="alert alert-warning mt-3">
                            <strong>Today's Recommendation:</strong><br>
                            ${advisory.waterNeeds.advisory}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    content.innerHTML = html;
}

// ====================================
// CHATBOT FUNCTIONS
// ====================================

function sendChatMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    // Add user message
    addChatMessage(message, 'user');
    input.value = '';
    
    // Get bot response
    setTimeout(() => {
        const response = generateChatbotResponse(message);
        addChatMessage(response, 'bot');
    }, 500);
}

function handleChatKeyPress(event) {
    if (event.key === 'Enter') {
        sendChatMessage();
    }
}

function askQuestion(question) {
    document.getElementById('chatInput').value = question;
    setTimeout(() => sendChatMessage(), 100);
}

function addChatMessage(text, sender) {
    const chatHistory = document.getElementById('chatHistory');
    if (!chatHistory) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `d-flex mb-3 chat-message ${sender === 'user' ? 'user' : 'bot'}`;
    
    const bubbleDiv = document.createElement('div');
    bubbleDiv.className = 'chat-bubble';
    bubbleDiv.textContent = text;
    
    messageDiv.appendChild(bubbleDiv);
    chatHistory.appendChild(messageDiv);
    
    // Scroll to bottom
    chatHistory.scrollTop = chatHistory.scrollHeight;
}

function generateChatbotResponse(userMessage) {
    const message = userMessage.toLowerCase();
    
    // Check keywords in chatbot responses
    for (const [category, data] of Object.entries(chatbotResponses)) {
        for (const keyword of data.keywords) {
            if (message.includes(keyword)) {
                const responses = data.responses;
                return responses[Math.floor(Math.random() * responses.length)];
            }
        }
    }
    
    // Default response
    const defaultResponses = [
        'That\'s a great question about farming! Based on current weather alerts and your location, I recommend checking the Weather Alerts page for specific conditions.',
        'I\'m your farming expert. For detailed information, please visit the Crop Advisory page or check real-time alerts.',
        'Your question is important for farming success. Please refer to specific sections of the app for detailed guidance.',
        'I\'m here to help! Ask me about weather, irrigation, pests, or crop care.'
    ];
    
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}

// ====================================
// UTILITY FUNCTIONS
// ====================================

function showToast(message) {
    // Create toast notification
    const toast = document.createElement('div');
    toast.className = 'alert alert-success alert-dismissible fade show position-fixed';
    toast.style.cssText = 'top: 20px; right: 20px; min-width: 250px; z-index: 9999;';
    toast.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(toast);
    
    // Auto dismiss after 3 seconds
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// Smooth scrolling for navigation
document.addEventListener('DOMContentLoaded', function() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '#!') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
});

// Add active class to current nav link
document.addEventListener('DOMContentLoaded', function() {
    const currentLocation = location.pathname.split('/').pop();
    const menuItems = document.querySelectorAll('.navbar-nav .nav-link');
    
    menuItems.forEach(item => {
        const href = item.getAttribute('href');
        if (href === currentLocation || (currentLocation === '' && href === 'index.html')) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
});

// Mobile menu close on link click
document.addEventListener('DOMContentLoaded', function() {
    const navbarCollapse = document.querySelector('.navbar-collapse');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                    toggle: false
                });
                bsCollapse.hide();
            }
        });
    });
});

// Intersection Observer for fade-in animations
document.addEventListener('DOMContentLoaded', function() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeIn 0.6s ease';
            }
        });
    });
    
    document.querySelectorAll('.card, .feature-card, .alert-card').forEach(element => {
        observer.observe(element);
    });
});

// Export functions for global use
window.changeLanguage = changeLanguage;
window.generateAlerts = generateAlerts;
window.filterAlerts = filterAlerts;
window.playVoiceAlert = playVoiceAlert;
window.displayAdvisory = displayAdvisory;
window.sendChatMessage = sendChatMessage;
window.handleChatKeyPress = handleChatKeyPress;
window.askQuestion = askQuestion;
window.addChatMessage = addChatMessage;
window.showToast = showToast;
