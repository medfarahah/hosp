// Doctor Dashboard JavaScript

// Mock Data
const mockAppointments = [
    {
        id: 1,
        patientName: "Ahmed Hassan",
        patientId: "P001",
        time: "09:00",
        date: "Today",
        status: "upcoming",
        age: 45,
        gender: "Male",
        phone: "+253 77 12 34 56",
        reason: "Cardiac Checkup"
    },
    {
        id: 2,
        patientName: "Fatima Ali",
        patientId: "P002",
        time: "10:30",
        date: "Today",
        status: "upcoming",
        age: 32,
        gender: "Female",
        phone: "+253 77 23 45 67",
        reason: "Follow-up Consultation"
    },
    {
        id: 3,
        patientName: "Mohamed Ibrahim",
        patientId: "P003",
        time: "11:15",
        date: "Today",
        status: "completed",
        age: 58,
        gender: "Male",
        phone: "+253 77 34 56 78",
        reason: "Routine Checkup"
    },
    {
        id: 4,
        patientName: "Aisha Mohamed",
        patientId: "P004",
        time: "14:00",
        date: "Today",
        status: "upcoming",
        age: 28,
        gender: "Female",
        phone: "+253 77 45 67 89",
        reason: "Initial Consultation"
    },
    {
        id: 5,
        patientName: "Omar Hassan",
        patientId: "P005",
        time: "15:30",
        date: "Today",
        status: "completed",
        age: 65,
        gender: "Male",
        phone: "+253 77 56 78 90",
        reason: "Prescription Review"
    }
];

// Utility Functions
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    if (!toast) {
        const toastEl = document.createElement('div');
        toastEl.id = 'toast';
        toastEl.className = `toast ${type}`;
        document.body.appendChild(toastEl);
    }
    
    const toastEl = document.getElementById('toast');
    toastEl.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    toastEl.classList.add('show');
    
    setTimeout(() => {
        toastEl.classList.remove('show');
    }, 3000);
}

function formatTime(time) {
    return time;
}

function getStatusBadge(status) {
    const statusMap = {
        'upcoming': { class: 'status-upcoming', text: 'Upcoming' },
        'completed': { class: 'status-completed', text: 'Completed' },
        'pending': { class: 'status-pending', text: 'Pending' }
    };
    return statusMap[status] || statusMap.pending;
}

// Login Handler
document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('doctorLoginForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;
            
            // Demo validation
            if (email === 'doctor@cheiko.com' && password === 'doctor123') {
                sessionStorage.setItem('doctorLoggedIn', 'true');
                sessionStorage.setItem('doctorName', 'Dr. Mohamed Ali');
                window.location.href = 'dashboard-doctor-mobile.html';
            } else {
                showToast('Invalid credentials. Use demo account.', 'error');
            }
        });
    }
});

// Render Appointments
function renderAppointments(appointments = mockAppointments) {
    const container = document.getElementById('appointmentsList');
    if (!container) return;
    
    if (appointments.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-calendar-times"></i>
                <p>No appointments scheduled for today</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = appointments.map(appointment => {
        const status = getStatusBadge(appointment.status);
        const initials = appointment.patientName.split(' ').map(n => n[0]).join('');
        
        return `
            <div class="appointment-card">
                <div class="appointment-header">
                    <div class="patient-info">
                        <h3>${appointment.patientName}</h3>
                        <p>ID: ${appointment.patientId} • ${appointment.reason}</p>
                    </div>
                    <div class="appointment-time">
                        <div class="time">${appointment.time}</div>
                        <div class="date">${appointment.date}</div>
                    </div>
                </div>
                <span class="status-badge ${status.class}">${status.text}</span>
                <div class="appointment-actions">
                    <button class="btn-primary" onclick="viewAppointment(${appointment.id})">
                        View Details
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

// View Appointment Details
function viewAppointment(id) {
    const appointment = mockAppointments.find(a => a.id === id);
    if (!appointment) return;
    
    sessionStorage.setItem('currentAppointment', JSON.stringify(appointment));
    window.location.href = 'appointment-detail.html';
}

// Load Appointment Detail
function loadAppointmentDetail() {
    const appointmentData = sessionStorage.getItem('currentAppointment');
    if (!appointmentData) {
        window.location.href = 'dashboard-doctor-mobile.html';
        return;
    }
    
    const appointment = JSON.parse(appointmentData);
    const initials = appointment.patientName.split(' ').map(n => n[0]).join('');
    
    document.getElementById('patientName').textContent = appointment.patientName;
    document.getElementById('patientInitials').textContent = initials;
    document.getElementById('patientId').textContent = appointment.patientId;
    document.getElementById('patientAge').textContent = `${appointment.age} years`;
    document.getElementById('patientGender').textContent = appointment.gender;
    document.getElementById('patientPhone').textContent = appointment.phone;
    document.getElementById('appointmentTime').textContent = `${appointment.time} - ${appointment.date}`;
    document.getElementById('appointmentReason').textContent = appointment.reason;
    
    const status = getStatusBadge(appointment.status);
    const statusEl = document.getElementById('appointmentStatus');
    statusEl.className = `status-badge ${status.class}`;
    statusEl.textContent = status.text;
}

// Handle File Upload
function handleFileUpload() {
    const fileInput = document.getElementById('resultFile');
    const fileName = document.getElementById('fileName');
    
    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            fileName.textContent = file.name;
            fileName.style.display = 'block';
        }
    });
    
    const uploadArea = document.querySelector('.file-upload-area');
    if (uploadArea) {
        uploadArea.addEventListener('click', () => {
            fileInput.click();
        });
    }
}

// Submit Result
function submitResult() {
    const form = document.getElementById('uploadForm');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const file = document.getElementById('resultFile').files[0];
        const note = document.getElementById('medicalNote').value.trim();
        
        if (!file && !note) {
            showToast('Please upload a file or add a note', 'error');
            return;
        }
        
        // Simulate upload
        showToast('Result uploaded successfully!', 'success');
        
        setTimeout(() => {
            window.location.href = 'appointment-detail.html';
        }, 1500);
    });
}

// Check Authentication
function checkAuth() {
    const isLoggedIn = sessionStorage.getItem('doctorLoggedIn');
    if (!isLoggedIn && !window.location.pathname.includes('login')) {
        window.location.href = 'login-doctor.html';
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    
    // Load appointments on dashboard
    if (document.getElementById('appointmentsList')) {
        renderAppointments();
    }
    
    // Load appointment detail
    if (document.getElementById('patientName')) {
        loadAppointmentDetail();
    }
    
    // Handle file upload
    if (document.getElementById('resultFile')) {
        handleFileUpload();
        submitResult();
    }
    
    // Set doctor name in header
    const doctorName = sessionStorage.getItem('doctorName');
    if (doctorName && document.getElementById('doctorName')) {
        document.getElementById('doctorName').textContent = doctorName;
    }
});

