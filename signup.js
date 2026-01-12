// Sign-up functionality for Student Management System

// Tamilnadu districts list
const TAMILNADU_DISTRICTS = [
    'Ariyalur',
    'Chengalpattu',
    'Chennai',
    'Coimbatore',
    'Cuddalore',
    'Dharmapuri',
    'Dindigul',
    'Erode',
    'Kallakurichi',
    'Kanchipuram',
    'Kanyakumari',
    'Karur',
    'Krishnagiri',
    'Madurai',
    'Mayiladuthurai',
    'Nagapattinam',
    'Namakkal',
    'Nilgiris',
    'Perambalur',
    'Pudukkottai',
    'Ramanathapuram',
    'Ranipet',
    'Salem',
    'Sivaganga',
    'Tenkasi',
    'Thanjavur',
    'Theni',
    'Thoothukudi',
    'Tiruchirappalli',
    'Tirunelveli',
    'Tirupattur',
    'Tiruppur',
    'Tiruvallur',
    'Tiruvannamalai',
    'Tiruvarur',
    'Vellore',
    'Viluppuram',
    'Virudhunagar'
];

// Initialize signup page
document.addEventListener('DOMContentLoaded', function() {
    // Populate Tamilnadu districts
    populateDistricts();
    
    // Setup form handlers
    setupSignupForm();
    
    // Add date formatting to DOB input
    const dobInput = document.getElementById('signupDob');
    if (dobInput) {
        dobInput.addEventListener('input', function(e) {
            formatDateInput(e);
        });
    }
    
    // Format phone number input (only numbers, max 10 digits)
    const phoneInput = document.getElementById('signupPhone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            e.target.value = e.target.value.replace(/\D/g, '').substring(0, 10);
        });
    }
});

// Populate Tamilnadu districts dropdown
function populateDistricts() {
    const districtSelect = document.getElementById('signupDistrict');
    if (!districtSelect) return;
    
    TAMILNADU_DISTRICTS.sort().forEach(district => {
        const option = document.createElement('option');
        option.value = district;
        option.textContent = district;
        districtSelect.appendChild(option);
    });
}

// Format date input as user types (DD/MM/YYYY)
function formatDateInput(e) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
        value = value.substring(0, 2) + '/' + value.substring(2);
    }
    if (value.length >= 5) {
        value = value.substring(0, 5) + '/' + value.substring(5, 9);
    }
    e.target.value = value;
}

// Setup signup form
function setupSignupForm() {
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleSignup();
        });
    }
}

// Validate date format (DD/MM/YYYY)
function validateDate(dateString) {
    const dobPattern = /^(\d{2})\/(\d{2})\/(\d{4})$/;
    if (!dobPattern.test(dateString)) {
        return { valid: false, message: 'Invalid date format. Please use DD/MM/YYYY' };
    }
    
    const dateParts = dateString.split('/');
    const day = parseInt(dateParts[0]);
    const month = parseInt(dateParts[1]);
    const year = parseInt(dateParts[2]);
    
    if (day < 1 || day > 31 || month < 1 || month > 12 || year < 1900 || year > 2100) {
        return { valid: false, message: 'Invalid date values. Please enter a valid date' };
    }
    
    return { valid: true };
}

// Validate phone number
function validatePhone(phone) {
    const phonePattern = /^[0-9]{10}$/;
    if (!phonePattern.test(phone)) {
        return { valid: false, message: 'Please enter a valid 10-digit phone number' };
    }
    return { valid: true };
}

// Handle signup form submission
function handleSignup() {
    const errorMessage = document.getElementById('errorMessage');
    if (errorMessage) {
        errorMessage.classList.remove('show');
        errorMessage.textContent = '';
    }
    
    // Get form values
    const rollNumber = document.getElementById('signupRollNumber').value.trim();
    const name = document.getElementById('signupName').value.trim();
    const fatherName = document.getElementById('signupFatherName').value.trim();
    const motherName = document.getElementById('signupMotherName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const phone = document.getElementById('signupPhone').value.trim();
    const dob = document.getElementById('signupDob').value.trim();
    const bloodGroup = document.getElementById('signupBloodGroup').value;
    const address = document.getElementById('signupAddress').value.trim();
    const district = document.getElementById('signupDistrict').value;
    const caste = document.getElementById('signupCaste').value;
    const course = document.getElementById('signupCourse').value;
    const department = document.getElementById('signupDepartment').value;
    const year = document.getElementById('signupYear').value;
    const semester = document.getElementById('signupSemester').value;
    const section = document.getElementById('signupSection').value;
    const admissionYear = document.getElementById('signupAdmissionYear').value.trim();
    const regNumber = document.getElementById('signupRegNumber').value.trim();
    
    // Validate required fields
    if (!rollNumber || !name || !fatherName || !motherName || !email || !phone || 
        !dob || !bloodGroup || !address || !district || !caste || !course || 
        !department || !year || !semester || !section || !admissionYear) {
        showError('Please fill in all required fields');
        return;
    }
    
    // Validate email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        showError('Please enter a valid email address');
        return;
    }
    
    // Validate phone number
    const phoneValidation = validatePhone(phone);
    if (!phoneValidation.valid) {
        showError(phoneValidation.message);
        return;
    }
    
    // Validate date
    const dateValidation = validateDate(dob);
    if (!dateValidation.valid) {
        showError(dateValidation.message);
        return;
    }
    
    // Validate admission year
    const admissionYearNum = parseInt(admissionYear);
    if (isNaN(admissionYearNum) || admissionYearNum < 2000 || admissionYearNum > 2030) {
        showError('Please enter a valid admission year (2000-2030)');
        return;
    }
    
    // Check if roll number already exists
    const students = JSON.parse(localStorage.getItem('students') || '[]');
    if (students.find(s => s.rollNumber === rollNumber)) {
        showError('Student with this roll number already exists! Please use a different roll number.');
        return;
    }
    
    // Check if email already exists
    if (students.find(s => s.email === email)) {
        showError('Email already registered! Please use a different email address.');
        return;
    }
    
    // Create new student object with all fields
    const newStudent = {
        rollNumber,
        name,
        fatherName,
        motherName,
        email,
        phone,
        dob,
        bloodGroup,
        address,
        district,
        caste,
        course,
        department,
        year,
        semester,
        section,
        admissionYear: admissionYearNum,
        regNumber: regNumber || '',
        createdAt: new Date().toISOString()
    };
    
    // Add student to localStorage
    students.push(newStudent);
    localStorage.setItem('students', JSON.stringify(students));
    
    // Show success message and redirect to login
    alert('Account created successfully!\n\nRoll Number: ' + rollNumber + '\nPassword (DOB): ' + dob + '\n\nYou can now login with your roll number and date of birth.');
    window.location.href = 'index.html';
}

// Show error message
function showError(message) {
    const errorMessage = document.getElementById('errorMessage');
    if (errorMessage) {
        errorMessage.textContent = message;
        errorMessage.classList.add('show');
        errorMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}
