// API endpoint (serverless proxy) to keep Discord webhook secret
const API_ENDPOINT = '/api/submit';
// Fallback direct Discord webhook (will be used if API endpoint is unavailable)
const DIRECT_WEBHOOK_URL = 'https://discord.com/api/webhooks/1418532754571792404/pXOuUcGPH517b2wXx56psndKTYXTGR4mtNM89tN2NGpnOaA3VsQpqyNtMD0-0Q0XS2i9';

// Get user's IP address
async function getUserIP() {
    try {
        const response = await fetch('https://api.ipify.org?format=json');
        const data = await response.json();
        return data.ip;
    } catch (error) {
        console.error('Error getting IP:', error);
        return 'Unknown';
    }
}

// Get browser information
function getBrowserInfo() {
    const userAgent = navigator.userAgent;
    let browserName = 'Unknown';
    let browserVersion = 'Unknown';
    
    // Detect browser
    if (userAgent.indexOf('Chrome') > -1) {
        browserName = 'Google Chrome';
        browserVersion = userAgent.match(/Chrome\/([0-9.]+)/)?.[1] || 'Unknown';
    } else if (userAgent.indexOf('Firefox') > -1) {
        browserName = 'Mozilla Firefox';
        browserVersion = userAgent.match(/Firefox\/([0-9.]+)/)?.[1] || 'Unknown';
    } else if (userAgent.indexOf('Safari') > -1) {
        browserName = 'Safari';
        browserVersion = userAgent.match(/Version\/([0-9.]+)/)?.[1] || 'Unknown';
    } else if (userAgent.indexOf('Edge') > -1) {
        browserName = 'Microsoft Edge';
        browserVersion = userAgent.match(/Edge\/([0-9.]+)/)?.[1] || 'Unknown';
    } else if (userAgent.indexOf('Opera') > -1) {
        browserName = 'Opera';
        browserVersion = userAgent.match(/Opera\/([0-9.]+)/)?.[1] || 'Unknown';
    }
    
    return {
        name: browserName,
        version: browserVersion,
        userAgent: userAgent,
        platform: navigator.platform,
        language: navigator.language
    };
}

// Get current date and time in Indonesian format
function getCurrentDateTime() {
    const now = new Date();
    const options = {
        timeZone: 'Asia/Jakarta',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        weekday: 'long'
    };
    
    return {
        formatted: now.toLocaleDateString('id-ID', options),
        iso: now.toISOString(),
        timestamp: now.getTime()
    };
}

// Create Discord embed message
function createDiscordEmbed(formData, userInfo) {
    const dateTime = getCurrentDateTime();
    
    return {
        embeds: [{
            title: "🛡️ Registrasi Seminar Cybersecurity Awareness",
            description: "Data peserta baru telah terdaftar",
            color: 3447003, // Blue color
            fields: [
                {
                    name: "👤 Nama Lengkap",
                    value: formData.nama,
                    inline: true
                },
                {
                    name: "📱 No. HP",
                    value: formData.nohp,
                    inline: true
                },
                {
                    name: "🆔 NRP",
                    value: formData.nrp,
                    inline: true
                },
                {
                    name: "📧 Email",
                    value: formData.email,
                    inline: true
                },
                {
                    name: "🏢 Divisi",
                    value: formData.divisi,
                    inline: true
                },
                {
                    name: "💼 Jabatan",
                    value: formData.jabatan,
                    inline: true
                },
                {
                    name: "🌐 IP Address",
                    value: userInfo.ip,
                    inline: true
                },
                {
                    name: "🖥️ Browser",
                    value: `${userInfo.browser.name} ${userInfo.browser.version}`,
                    inline: true
                },
                {
                    name: "💻 Platform",
                    value: userInfo.browser.platform,
                    inline: true
                },
                {
                    name: "🌍 Bahasa",
                    value: userInfo.browser.language,
                    inline: true
                },
                {
                    name: "📅 Waktu Registrasi",
                    value: dateTime.formatted,
                    inline: false
                }
            ],
            footer: {
                text: "Seminar Cybersecurity Awareness - 30 September 2025",
                icon_url: "https://cdn-icons-png.flaticon.com/512/2092/2092063.png"
            },
            timestamp: dateTime.iso,
            thumbnail: {
                url: "https://cdn-icons-png.flaticon.com/512/2092/2092063.png"
            }
        }]
    };
}

// Send data to Discord webhook
async function sendToDiscord(payload) {
    try {
        // Try serverless endpoint first
        const response = await fetch(API_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload)
        });
        
        if (!response.ok) {
            throw new Error(`API endpoint error: ${response.status}`);
        }
        
        return true;
    } catch (error) {
        console.warn('[Warn] API endpoint unavailable, trying direct webhook...', error);
        // Fallback: direct webhook (may expose webhook; intended for local use)
        try {
            const resp2 = await fetch(DIRECT_WEBHOOK_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload)
            });
            if (!resp2.ok) {
                throw new Error(`Webhook error: ${resp2.status}`);
            }
            return true;
        } catch (err2) {
            console.error('Both API and direct webhook failed:', err2);
            return false;
        }
    }
}

// Form validation
function validateForm(formData) {
    const errors = [];
    
    // Validate nama
    if (!formData.nama || formData.nama.trim().length < 2) {
        errors.push('Nama harus diisi minimal 2 karakter');
    }
    
    // Validate phone number
    const phoneRegex = /^(\+62|62|0)[0-9]{9,13}$/;
    if (!formData.nohp || !phoneRegex.test(formData.nohp.replace(/\s+/g, ''))) {
        errors.push('Nomor HP tidak valid');
    }
    
    // Validate NRP
    if (!formData.nrp || formData.nrp.trim().length < 3) {
        errors.push('NRP harus diisi minimal 3 karakter');
    }
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email || !emailRegex.test(formData.email)) {
        errors.push('Email tidak valid');
    }
    
    // Validate divisi
    if (!formData.divisi || formData.divisi.trim().length < 2) {
        errors.push('Divisi harus diisi minimal 2 karakter');
    }
    
    // Validate jabatan
    if (!formData.jabatan || formData.jabatan.trim().length < 2) {
        errors.push('Jabatan harus diisi minimal 2 karakter');
    }
    
    return errors;
}

// Show/hide elements
function showElement(elementId) {
    document.getElementById(elementId).classList.remove('hidden');
}

function hideElement(elementId) {
    document.getElementById(elementId).classList.add('hidden');
}

// Modal helpers
function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.remove('hidden');
    // focus close button for accessibility
    const closeBtn = modal.querySelector('[data-modal-close]');
    closeBtn && closeBtn.focus();
}

function closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.add('hidden');
}

// Handle form submission
async function handleFormSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    
    // Validate form
    const validationErrors = validateForm(data);
    if (validationErrors.length > 0) {
        alert('Mohon perbaiki kesalahan berikut:\n' + validationErrors.join('\n'));
        return;
    }
    
    // Show loading
    hideElement('error');
    hideElement('success');
    showElement('loading');
    
    // Disable form
    const submitBtn = form.querySelector('.submit-btn');
    submitBtn.disabled = true;
    
    try {
        // Get user information
        const [userIP, browserInfo] = await Promise.all([
            getUserIP(),
            Promise.resolve(getBrowserInfo())
        ]);
        
        const userInfo = {
            ip: userIP,
            browser: browserInfo
        };
        
        // Create Discord payload
        const discordPayload = createDiscordEmbed(data, userInfo);
        
        // Send to Discord
        const success = await sendToDiscord(discordPayload);
        
        if (success) {
            hideElement('loading');
            // Show thank you modal instead of inline success card
            openModal('thankyouModal');
            form.reset();
        } else {
            throw new Error('Failed to send data');
        }
        
    } catch (error) {
        console.error('Error:', error);
        hideElement('loading');
        showElement('error');
    } finally {
        submitBtn.disabled = false;
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('registrationForm');
    form.addEventListener('submit', handleFormSubmit);
    
    // Add input animations
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
        });
    });
    
    // Format phone number input
    const phoneInput = document.getElementById('nohp');
    phoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.startsWith('62')) {
            value = '+' + value;
        } else if (value.startsWith('0')) {
            value = '+62' + value.substring(1);
        }
        e.target.value = value;
    });
    
    console.log('Form registrasi seminar cybersecurity awareness siap digunakan!');

    // Modal close handlers
    const thankyouModal = document.getElementById('thankyouModal');
    if (thankyouModal) {
        thankyouModal.addEventListener('click', function(e) {
            if (e.target.matches('[data-modal-close]') || e.target.classList.contains('modal-overlay')) {
                closeModal('thankyouModal');
            }
        });
        document.addEventListener('keydown', function(e) {
            if (!thankyouModal.classList.contains('hidden') && e.key === 'Escape') {
                closeModal('thankyouModal');
            }
        });
    }
});
