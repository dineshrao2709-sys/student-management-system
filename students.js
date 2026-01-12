// Student Management functionality

// Tamilnadu districts list (same as in signup.js)
const TAMILNADU_DISTRICTS = [
    'Ariyalur', 'Chengalpattu', 'Chennai', 'Coimbatore', 'Cuddalore', 'Dharmapuri',
    'Dindigul', 'Erode', 'Kallakurichi', 'Kanchipuram', 'Kanyakumari', 'Karur',
    'Krishnagiri', 'Madurai', 'Mayiladuthurai', 'Nagapattinam', 'Namakkal', 'Nilgiris',
    'Perambalur', 'Pudukkottai', 'Ramanathapuram', 'Ranipet', 'Salem', 'Sivaganga',
    'Tenkasi', 'Thanjavur', 'Theni', 'Thoothukudi', 'Tiruchirappalli', 'Tirunelveli',
    'Tirupattur', 'Tiruppur', 'Tiruvallur', 'Tiruvannamalai', 'Tiruvarur', 'Vellore',
    'Viluppuram', 'Virudhunagar'
];

// Initialize dashboard on page load
document.addEventListener('DOMContentLoaded', function() {
    // Check authentication
    const currentUser = localStorage.getItem('currentUser');
    if (!currentUser) {
        window.location.href = 'index.html';
        return;
    }
    
    // Display current user
    const currentUserSpan = document.getElementById('currentUser');
    if (currentUserSpan) {
        currentUserSpan.textContent = currentUser;
    }
    
    // Populate districts in modals
    populateDistrictsInModals();
    
    // Initialize demo data if no students exist
    initializeDemoData();
    
    // Load and display students
    loadStudents();
    
    // Setup form handlers
    setupFormHandlers();
    
    // Setup modal close handlers
    setupModalHandlers();
});

// Populate Tamilnadu districts in add/update modals
function populateDistrictsInModals() {
    const addDistrictSelect = document.getElementById('addDistrict');
    const updateDistrictSelect = document.getElementById('updateDistrict');
    
    TAMILNADU_DISTRICTS.sort().forEach(district => {
        // Add to add modal
        if (addDistrictSelect) {
            const option1 = document.createElement('option');
            option1.value = district;
            option1.textContent = district;
            addDistrictSelect.appendChild(option1);
        }
        
        // Add to update modal
        if (updateDistrictSelect) {
            const option2 = document.createElement('option');
            option2.value = district;
            option2.textContent = district;
            updateDistrictSelect.appendChild(option2);
        }
    });
}

// Initialize demo data for first-time use
function initializeDemoData() {
    const students = JSON.parse(localStorage.getItem('students') || '[]');
    if (students.length === 0) {
        const demoStudents = [
            {
                rollNumber: 'ST001',
                name: 'John Doe',
                email: 'john.doe@example.com',
                dob: '15/05/2000'
            },
            {
                rollNumber: 'ST002',
                name: 'Jane Smith',
                email: 'jane.smith@example.com',
                dob: '22/08/2001'
            }
        ];
        localStorage.setItem('students', JSON.stringify(demoStudents));
    }
}

// Setup form event handlers
function setupFormHandlers() {
    // Add student form
    const addStudentForm = document.getElementById('addStudentForm');
    if (addStudentForm) {
        addStudentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleAddStudent();
        });
        
        // Add date formatting to DOB input
        const addDobInput = document.getElementById('addDob');
        if (addDobInput) {
            addDobInput.addEventListener('input', function(e) {
                formatDateInput(e);
            });
        }
        
        // Format phone number input (only numbers, max 10 digits)
        const addPhoneInput = document.getElementById('addPhone');
        if (addPhoneInput) {
            addPhoneInput.addEventListener('input', function(e) {
                e.target.value = e.target.value.replace(/\D/g, '').substring(0, 10);
            });
        }
    }
    
    // Update student form
    const updateStudentForm = document.getElementById('updateStudentForm');
    if (updateStudentForm) {
        updateStudentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleUpdateStudent();
        });
        
        // Add date formatting to DOB input
        const updateDobInput = document.getElementById('updateDob');
        if (updateDobInput) {
            updateDobInput.addEventListener('input', function(e) {
                formatDateInput(e);
            });
        }
        
        // Format phone number input (only numbers, max 10 digits)
        const updatePhoneInput = document.getElementById('updatePhone');
        if (updatePhoneInput) {
            updatePhoneInput.addEventListener('input', function(e) {
                e.target.value = e.target.value.replace(/\D/g, '').substring(0, 10);
            });
        }
    }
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

// Setup modal handlers
function setupModalHandlers() {
    // Close modal when clicking outside
    window.onclick = function(event) {
        const addModal = document.getElementById('addStudentModal');
        const updateModal = document.getElementById('updateStudentModal');
        
        if (event.target === addModal) {
            closeAddStudentModal();
        }
        if (event.target === updateModal) {
            closeUpdateStudentModal();
        }
    };
    
    // Close modal on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeAddStudentModal();
            closeUpdateStudentModal();
        }
    });
}

// Load and display all students
function loadStudents() {
    const students = JSON.parse(localStorage.getItem('students') || '[]');
    const tableBody = document.getElementById('studentsTableBody');
    
    if (!tableBody) return;
    
    if (students.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="8" class="empty-state">
                    <div class="empty-state-icon">📋</div>
                    <div class="empty-state-text">No students found</div>
                    <div class="empty-state-hint">Click "Add Student" to add a new student or direct students to sign up</div>
                </td>
            </tr>
        `;
        return;
    }
    
    // Sort students by roll number
    const sortedStudents = [...students].sort((a, b) => 
        a.rollNumber.localeCompare(b.rollNumber)
    );
    
    tableBody.innerHTML = sortedStudents.map(student => {
        // Handle legacy students that might not have all fields
        const phone = student.phone || '-';
        const course = student.course || '-';
        const department = student.department || '-';
        const year = student.year || '-';
        const semester = student.semester || '-';
        const district = student.district || '-';
        
        return `
        <tr>
            <td><strong>${escapeHtml(student.rollNumber)}</strong></td>
            <td>${escapeHtml(student.name)}</td>
            <td>${escapeHtml(student.email)}</td>
            <td>${escapeHtml(phone)}</td>
            <td>${escapeHtml(course)}/${escapeHtml(department)}</td>
            <td>${escapeHtml(year)}/${escapeHtml(semester)}</td>
            <td>${escapeHtml(district)}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-warning" onclick="openUpdateStudentModal('${escapeHtml(student.rollNumber)}')" title="Update Student">
                        Update
                    </button>
                    <button class="btn btn-danger" onclick="deleteStudent('${escapeHtml(student.rollNumber)}')" title="Delete Student">
                        Delete
                    </button>
                </div>
            </td>
        </tr>
        `;
    }).join('');
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text ? text.replace(/[&<>"']/g, m => map[m]) : '';
}

// Open add student modal
function openAddStudentModal() {
    const modal = document.getElementById('addStudentModal');
    if (modal) {
        modal.classList.add('show');
        document.getElementById('addStudentForm').reset();
        document.getElementById('addRollNumber').focus();
    }
}

// Close add student modal
function closeAddStudentModal() {
    const modal = document.getElementById('addStudentModal');
    if (modal) {
        modal.classList.remove('show');
    }
}

// Open update student modal
function openUpdateStudentModal(rollNumber) {
    const students = JSON.parse(localStorage.getItem('students') || '[]');
    const student = students.find(s => s.rollNumber === rollNumber);
    
    if (!student) {
        alert('Student not found!');
        return;
    }
    
    // Populate form fields (handle legacy students with missing fields)
    document.getElementById('updateRollNumber').value = student.rollNumber;
    document.getElementById('displayRollNumber').value = student.rollNumber;
    document.getElementById('updateName').value = student.name || '';
    document.getElementById('updateEmail').value = student.email || '';
    document.getElementById('updateDob').value = student.dob || '';
    document.getElementById('updateFatherName').value = student.fatherName || '';
    document.getElementById('updateMotherName').value = student.motherName || '';
    document.getElementById('updatePhone').value = student.phone || '';
    document.getElementById('updateBloodGroup').value = student.bloodGroup || '';
    document.getElementById('updateAddress').value = student.address || '';
    document.getElementById('updateDistrict').value = student.district || '';
    document.getElementById('updateCaste').value = student.caste || '';
    document.getElementById('updateCourse').value = student.course || '';
    document.getElementById('updateDepartment').value = student.department || '';
    document.getElementById('updateYear').value = student.year || '';
    document.getElementById('updateSemester').value = student.semester || '';
    document.getElementById('updateSection').value = student.section || '';
    document.getElementById('updateAdmissionYear').value = student.admissionYear || '';
    document.getElementById('updateRegNumber').value = student.regNumber || '';
    
    // Show modal
    const modal = document.getElementById('updateStudentModal');
    if (modal) {
        modal.classList.add('show');
        document.getElementById('updateName').focus();
    }
}

// Close update student modal
function closeUpdateStudentModal() {
    const modal = document.getElementById('updateStudentModal');
    if (modal) {
        modal.classList.remove('show');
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

// Handle add student form submission
function handleAddStudent() {
    // Get all form values
    const rollNumber = document.getElementById('addRollNumber').value.trim();
    const name = document.getElementById('addName').value.trim();
    const fatherName = document.getElementById('addFatherName').value.trim();
    const motherName = document.getElementById('addMotherName').value.trim();
    const email = document.getElementById('addEmail').value.trim();
    const phone = document.getElementById('addPhone').value.trim();
    const dob = document.getElementById('addDob').value.trim();
    const bloodGroup = document.getElementById('addBloodGroup').value;
    const address = document.getElementById('addAddress').value.trim();
    const district = document.getElementById('addDistrict').value;
    const caste = document.getElementById('addCaste').value;
    const course = document.getElementById('addCourse').value;
    const department = document.getElementById('addDepartment').value;
    const year = document.getElementById('addYear').value;
    const semester = document.getElementById('addSemester').value;
    const section = document.getElementById('addSection').value;
    const admissionYear = document.getElementById('addAdmissionYear').value.trim();
    const regNumber = document.getElementById('addRegNumber').value.trim();
    
    // Validate required fields
    if (!rollNumber || !name || !fatherName || !motherName || !email || !phone || 
        !dob || !bloodGroup || !address || !district || !caste || !course || 
        !department || !year || !semester || !section || !admissionYear) {
        alert('Please fill in all required fields');
        return;
    }
    
    // Validate email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert('Please enter a valid email address');
        return;
    }
    
    // Validate phone number
    const phoneValidation = validatePhone(phone);
    if (!phoneValidation.valid) {
        alert(phoneValidation.message);
        return;
    }
    
    // Validate date
    const dateValidation = validateDate(dob);
    if (!dateValidation.valid) {
        alert(dateValidation.message);
        return;
    }
    
    // Validate admission year
    const admissionYearNum = parseInt(admissionYear);
    if (isNaN(admissionYearNum) || admissionYearNum < 2000 || admissionYearNum > 2030) {
        alert('Please enter a valid admission year (2000-2030)');
        return;
    }
    
    // Check if roll number already exists
    const students = JSON.parse(localStorage.getItem('students') || '[]');
    if (students.find(s => s.rollNumber === rollNumber)) {
        alert('Student with this roll number already exists!');
        return;
    }
    
    // Check if email already exists
    if (students.find(s => s.email === email)) {
        alert('Email already registered! Please use a different email address.');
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
    
    // Add student
    students.push(newStudent);
    localStorage.setItem('students', JSON.stringify(students));
    
    // Close modal and reload table
    closeAddStudentModal();
    loadStudents();
    alert('Student added successfully!');
}

// Handle update student form submission
function handleUpdateStudent() {
    // Get all form values
    const rollNumber = document.getElementById('updateRollNumber').value.trim();
    const name = document.getElementById('updateName').value.trim();
    const fatherName = document.getElementById('updateFatherName').value.trim();
    const motherName = document.getElementById('updateMotherName').value.trim();
    const email = document.getElementById('updateEmail').value.trim();
    const phone = document.getElementById('updatePhone').value.trim();
    const dob = document.getElementById('updateDob').value.trim();
    const bloodGroup = document.getElementById('updateBloodGroup').value;
    const address = document.getElementById('updateAddress').value.trim();
    const district = document.getElementById('updateDistrict').value;
    const caste = document.getElementById('updateCaste').value;
    const course = document.getElementById('updateCourse').value;
    const department = document.getElementById('updateDepartment').value;
    const year = document.getElementById('updateYear').value;
    const semester = document.getElementById('updateSemester').value;
    const section = document.getElementById('updateSection').value;
    const admissionYear = document.getElementById('updateAdmissionYear').value.trim();
    const regNumber = document.getElementById('updateRegNumber').value.trim();
    
    // Validate required fields
    if (!name || !fatherName || !motherName || !email || !phone || 
        !dob || !bloodGroup || !address || !district || !caste || !course || 
        !department || !year || !semester || !section || !admissionYear) {
        alert('Please fill in all required fields');
        return;
    }
    
    // Validate email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert('Please enter a valid email address');
        return;
    }
    
    // Validate phone number
    const phoneValidation = validatePhone(phone);
    if (!phoneValidation.valid) {
        alert(phoneValidation.message);
        return;
    }
    
    // Validate date
    const dateValidation = validateDate(dob);
    if (!dateValidation.valid) {
        alert(dateValidation.message);
        return;
    }
    
    // Validate admission year
    const admissionYearNum = parseInt(admissionYear);
    if (isNaN(admissionYearNum) || admissionYearNum < 2000 || admissionYearNum > 2030) {
        alert('Please enter a valid admission year (2000-2030)');
        return;
    }
    
    // Update student
    const students = JSON.parse(localStorage.getItem('students') || '[]');
    const studentIndex = students.findIndex(s => s.rollNumber === rollNumber);
    
    if (studentIndex === -1) {
        alert('Student not found!');
        return;
    }
    
    // Check if email is already used by another student
    const existingStudent = students.find(s => s.email === email && s.rollNumber !== rollNumber);
    if (existingStudent) {
        alert('Email already registered to another student! Please use a different email address.');
        return;
    }
    
    // Update student data (keep original roll number and creation date)
    const originalStudent = students[studentIndex];
    students[studentIndex] = {
        rollNumber: originalStudent.rollNumber, // Keep original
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
        createdAt: originalStudent.createdAt || new Date().toISOString() // Keep original creation date
    };
    
    localStorage.setItem('students', JSON.stringify(students));
    
    // Close modal and reload table
    closeUpdateStudentModal();
    loadStudents();
    alert('Student updated successfully!');
}

// Handle delete student
function deleteStudent(rollNumber) {
    const students = JSON.parse(localStorage.getItem('students') || '[]');
    const student = students.find(s => s.rollNumber === rollNumber);
    
    if (!student) {
        alert('Student not found!');
        return;
    }
    
    const confirmMessage = `Are you sure you want to delete student:\n\nRoll Number: ${student.rollNumber}\nName: ${student.name}\n\nThis action cannot be undone!`;
    
    if (!confirm(confirmMessage)) {
        return;
    }
    
    // Delete student
    const filteredStudents = students.filter(s => s.rollNumber !== rollNumber);
    localStorage.setItem('students', JSON.stringify(filteredStudents));
    
    // Reload table
    loadStudents();
    alert('Student deleted successfully!');
}
