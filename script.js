function showView(viewId) {
    document.getElementById('signupView').classList.add('hidden');
    document.getElementById('loginView').classList.add('hidden');
    document.getElementById('dashboardView').classList.add('hidden');
    document.getElementById(viewId).classList.remove('hidden');
}
document.getElementById('signupForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const username = document.getElementById('signupUsername').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;

    localStorage.setItem('user', JSON.stringify({ username, email, password }));
    alert('Account created successfully! Please login.');
    showView('loginView');
});
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;

    const storedUser = JSON.parse(localStorage.getItem('user'));

    if (storedUser && storedUser.username === username && storedUser.password === password) {
        document.getElementById('welcomeUser').textContent = username;
        showView('dashboardView');
    } else {
        alert('Invalid Username or Password!');
    }
});
function logout() {
    showView('loginView');
}
function calculateEDC() {
    const oldKw = parseFloat(document.getElementById('oldKw').value) || 0;
    const newKw = parseFloat(document.getElementById('newKw').value) || 0;
    
    if (newKw < oldKw) {
        alert("New Kw must be greater than or equal to Old Kw");
        return;
    }

    const usedKw = newKw - oldKw;
    let rate = 700; // rate per Kw

    if (usedKw > 200) {
        rate = 1000;
    } else if (usedKw > 100) {
        rate = 800;
    }

    const totalCost = usedKw * rate;
    document.getElementById('edcPayment').innerText = `Payment: $${totalCost.toLocaleString()} KHR (${usedKw} kWh)`;
}
function calculateGrade() {
    const score = parseFloat(document.getElementById('studentScore').value);
    const resultDiv = document.getElementById('gradeResult');

    if (isNaN(score) || score < 0 || score > 100) {
        resultDiv.innerText = "Please enter a valid score (0-100)";
        return;
    }

    let grade = '';
    if (score >= 90) {
        grade = 'A';
    } else if (score >= 80) {
        grade = 'B';
    } else if (score >= 70) {
        grade = 'C';
    } else if (score >= 60) {
        grade = 'D';
    } else if (score >= 50) {
        grade = 'E';
    } else {
        grade = 'F';
    }

    resultDiv.innerText = `Grade: ${grade}`;
}