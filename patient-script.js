// Patient Portal JavaScript

// Mock Data
const mockAppointments = [
    {
        id: 1,
        doctorName: "Dr. Mohamed Ali",
        department: "Cardiology",
        date: "Dec 25, 2024",
        time: "10:30 AM",
        status: "confirmed",
        appointmentId: "APT001"
    },
    {
        id: 2,
        doctorName: "Dr. Ahmed Mohamed",
        department: "Neurology",
        date: "Dec 28, 2024",
        time: "02:00 PM",
        status: "confirmed",
        appointmentId: "APT002"
    },
    {
        id: 3,
        doctorName: "Dr. Fatima Ibrahim",
        department: "Pediatrics",
        date: "Jan 5, 2025",
        time: "09:00 AM",
        status: "pending",
        appointmentId: "APT003"
    }
];

const mockResults = [
    {
        id: 1,
        appointmentId: "APT001",
        doctorName: "Dr. Mohamed Ali",
        date: "Dec 20, 2024",
        type: "Cardiac Checkup Report",
        status: "available",
        fileUrl: "#"
    },
    {
        id: 2,
        appointmentId: "APT002",
        doctorName: "Dr. Ahmed Mohamed",
        date: "Dec 15, 2024",
        type: "Blood Test Results",
        status: "available",
        fileUrl: "#"
    },
    {
        id: 3,
        appointmentId: "APT004",
        doctorName: "Dr. Khalid Habib",
        date: "Dec 10, 2024",
        type: "Dental X-Ray",
        status: "pending",
        fileUrl: null
    }
];

const mockDoctors = {
    "Cardiology": [
        { id: 1, name: "Dr. Mohamed Ali", available: true },
        { id: 2, name: "Dr. Sarah Johnson", available: true }
    ],
    "Neurology": [
        { id: 3, name: "Dr. Ahmed Mohamed", available: true },
        { id: 4, name: "Dr. Mark Wilson", available: true }
    ],
    "Pediatrics": [
        { id: 5, name: "Dr. Fatima Ibrahim", available: true },
        { id: 6, name: "Dr. Emily Davis", available: true }
    ],
    "Dental": [
        { id: 7, name: "Dr. Khalid Habib", available: true }
    ]
};

// Utility Functions
function showToast(message, type = 'success') {
    let toast = document.getElementById('toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        document.body.appendChild(toast);
    }
    
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function getStatusBadge(status) {
    const statusMap = {
        'pending': { class: 'status-pending', text: 'Pending' },
        'confirmed': { class: 'status-confirmed', text: 'Confirmed' },
        'completed': { class: 'status-completed', text: 'Completed' },
        'available': { class: 'status-available', text: 'Available' }
    };
    return statusMap[status] || statusMap.pending;
}

// Login Handler
document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('patientLoginForm');
    const registerForm = document.getElementById('patientRegisterForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;
            
            // Demo validation
            if (email === 'patient@cheiko.com' && password === 'patient123') {
                sessionStorage.setItem('patientLoggedIn', 'true');
                sessionStorage.setItem('patientName', 'Ahmed Hassan');
                sessionStorage.setItem('patientEmail', email);
                window.location.href = 'dashboard-patient-mobile.html';
            } else {
                showToast('Invalid credentials. Use demo account.', 'error');
            }
        });
    }
    
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('regName').value.trim();
            const email = document.getElementById('regEmail').value.trim();
            const password = document.getElementById('regPassword').value;
            const phone = document.getElementById('regPhone').value.trim();
            
            if (name && email && password && phone) {
                sessionStorage.setItem('patientLoggedIn', 'true');
                sessionStorage.setItem('patientName', name);
                sessionStorage.setItem('patientEmail', email);
                showToast('Registration successful!', 'success');
                
                setTimeout(() => {
                    window.location.href = 'dashboard-patient-mobile.html';
                }, 1500);
            } else {
                showToast('Please fill all fields', 'error');
            }
        });
    }
});

// Render Dashboard
function renderDashboard() {
    const patientName = sessionStorage.getItem('patientName') || 'Patient';
    const greetingEl = document.getElementById('greeting');
    if (greetingEl) {
        const hour = new Date().getHours();
        const greeting = hour < 12 ? 'Good Morning' : hour < 18 ? 'Good Afternoon' : 'Good Evening';
        greetingEl.textContent = `${greeting}, ${patientName.split(' ')[0]}!`;
    }
    
    // Show next appointment
    const nextAppointment = mockAppointments.find(apt => apt.status === 'confirmed' || apt.status === 'pending');
    const nextAptEl = document.getElementById('nextAppointment');
    
    if (nextAptEl && nextAppointment) {
        const status = getStatusBadge(nextAppointment.status);
        nextAptEl.innerHTML = `
            <div class="appointment-header">
                <div class="appointment-info">
                    <h3>${nextAppointment.doctorName}</h3>
                    <p>${nextAppointment.department}</p>
                </div>
                <div class="appointment-time">
                    <div class="time">${nextAppointment.time}</div>
                    <div class="date">${nextAppointment.date}</div>
                </div>
            </div>
            <span class="status-badge ${status.class}">${status.text}</span>
        `;
    } else if (nextAptEl) {
        nextAptEl.innerHTML = `
            <p style="text-align: center; color: var(--text-gray); padding: 1rem;">
                No upcoming appointments. Book one now!
            </p>
        `;
    }
}

// Render Appointments List
function renderAppointments() {
    const container = document.getElementById('appointmentsList');
    if (!container) return;
    
    if (mockAppointments.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-calendar-times"></i>
                <h3>No Appointments</h3>
                <p>You haven't booked any appointments yet</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = mockAppointments.map(appointment => {
        const status = getStatusBadge(appointment.status);
        
        return `
            <div class="appointment-card">
                <div class="appointment-header">
                    <div class="appointment-info">
                        <h3>${appointment.doctorName}</h3>
                        <p>${appointment.department}</p>
                        <p style="font-size: 0.85rem; color: var(--text-gray);">ID: ${appointment.appointmentId}</p>
                    </div>
                    <div class="appointment-time">
                        <div class="time">${appointment.time}</div>
                        <div class="date">${appointment.date}</div>
                    </div>
                </div>
                <span class="status-badge ${status.class}">${status.text}</span>
            </div>
        `;
    }).join('');
}

// Render Medical Results
function renderResults() {
    const container = document.getElementById('resultsList');
    if (!container) return;
    
    const availableResults = mockResults.filter(r => r.status === 'available');
    
    if (availableResults.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-file-medical"></i>
                <h3>No Results Available</h3>
                <p>Your medical results will appear here once they're ready</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = mockResults.map(result => {
        const status = getStatusBadge(result.status);
        
        return `
            <div class="result-card">
                <div class="result-header">
                    <div class="result-info">
                        <h3>${result.type}</h3>
                        <p>${result.doctorName}</p>
                        <p style="font-size: 0.85rem; color: var(--text-gray);">${result.date}</p>
                    </div>
                    <span class="status-badge ${status.class}">${status.text}</span>
                </div>
                ${result.status === 'available' ? `
                    <div class="result-actions">
                        <button class="btn-primary" onclick="viewResult(${result.id})">
                            <i class="fas fa-eye"></i> View
                        </button>
                        <button class="btn-outline" onclick="downloadResult(${result.id})">
                            <i class="fas fa-download"></i> Download
                        </button>
                    </div>
                ` : ''}
            </div>
        `;
    }).join('');
}

// Handle Department Change
function handleDepartmentChange() {
    const deptSelect = document.getElementById('department');
    const doctorSelect = document.getElementById('doctor');
    
    if (deptSelect && doctorSelect) {
        deptSelect.addEventListener('change', (e) => {
            const department = e.target.value;
            const doctors = mockDoctors[department] || [];
            
            doctorSelect.innerHTML = '<option value="">Select Doctor</option>';
            doctors.forEach(doctor => {
                const option = document.createElement('option');
                option.value = doctor.id;
                option.textContent = doctor.name;
                doctorSelect.appendChild(option);
            });
        });
    }
}

// Book Appointment
function handleBooking() {
    const bookingForm = document.getElementById('bookingForm');
    if (!bookingForm) return;
    
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const department = document.getElementById('department').value;
        const doctorId = document.getElementById('doctor').value;
        const date = document.getElementById('appointmentDate').value;
        const time = document.getElementById('appointmentTime').value;
        
        if (!department || !doctorId || !date || !time) {
            showToast('Please fill all fields', 'error');
            return;
        }
        
        const selectedDoctor = Object.values(mockDoctors)
            .flat()
            .find(d => d.id === parseInt(doctorId));
        
        // Simulate booking
        showToast('Appointment booked successfully!', 'success');
        
        setTimeout(() => {
            window.location.href = 'appointments-list.html';
        }, 1500);
    });
}

// View/Download Result
function viewResult(id) {
    const result = mockResults.find(r => r.id === id);
    if (result && result.fileUrl) {
        showToast('Opening result...', 'success');
        // In real app, this would open the file
        window.open(result.fileUrl, '_blank');
    }
}

function downloadResult(id) {
    const result = mockResults.find(r => r.id === id);
    if (result && result.fileUrl) {
        showToast('Downloading result...', 'success');
        // In real app, this would download the file
        const link = document.createElement('a');
        link.href = result.fileUrl;
        link.download = `${result.type}.pdf`;
        link.click();
    }
}

// Check Authentication
function checkAuth() {
    const isLoggedIn = sessionStorage.getItem('patientLoggedIn');
    if (!isLoggedIn && !window.location.pathname.includes('login')) {
        window.location.href = 'login-patient.html';
    }
}

// Set minimum date to today
function setMinDate() {
    const dateInput = document.getElementById('appointmentDate');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    
    // Load dashboard
    if (document.getElementById('greeting')) {
        renderDashboard();
    }
    
    // Load appointments
    if (document.getElementById('appointmentsList')) {
        renderAppointments();
    }
    
    // Load results
    if (document.getElementById('resultsList')) {
        renderResults();
    }
    
    // Handle booking
    handleBooking();
    handleDepartmentChange();
    setMinDate();
    
    // Set patient name in header
    const patientName = sessionStorage.getItem('patientName');
    if (patientName && document.getElementById('patientName')) {
        document.getElementById('patientName').textContent = patientName;
    }
});

