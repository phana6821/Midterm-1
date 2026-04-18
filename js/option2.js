

    const loanForm = document.getElementById('loanForm');
    const resultsCard = document.getElementById('resultsCard');
   
    const scheduleBody = document.getElementById('scheduleBody');
    
    // Set default date to today
    const today = new Date();
    const dateInput = document.getElementById('date');
    dateInput.valueAsDate = today;
    
    // Form submission handler
    loanForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value.trim();
        const startDate = document.getElementById('date').value;
        const amount = parseFloat(document.getElementById('amount').value);
        const duration = parseInt(document.getElementById('duration').value);
        const interestRate = parseFloat(document.getElementById('interest').value);
        
        // Validate inputs
        if (!name || !startDate || isNaN(amount) || isNaN(duration) || isNaN(interestRate)) {
            alert('Please fill in all fields correctly');
            return;
        }
        
        if (amount <= 0 || duration <= 0 || interestRate < 0) {
            alert('Amount and duration must be positive numbers');
            return;
        }
        
        // គណនាកាលវិភាគប្រាក់កម្ចីដោយប្រើវិធីសាស្ត្រកាត់បន្ថយបំណុលនៅសល់
        const schedule = calculateReducingBalanceSchedule(amount, duration, interestRate, startDate);
        
        // បង្ហាញលទ្ធផល
        displayResults(name, amount, duration, interestRate, schedule);
    });
    
    // គណនាកាលវិភាគប្រាក់កម្ចីដោយប្រើវិធីសាស្ត្រកាត់បន្ថយបំណុលនៅសល់
    function calculateReducingBalanceSchedule(amount, duration, interestRate, startDate) {
        const schedule = [];
        const PriceOfMonth = amount / duration;
        let RemainingValue = amount;
        
        // ញែកកាលបរិច្ឆេទចាប់ផ្តើម
        const start = new Date(startDate);
        
        for (let i = 0; i < duration; i++) {
            // គណនាកាលបរិច្ឆេទទូទាត់ប្រាក់ (បន្ថែមខែ)
            const paymentDate = new Date(start);
            paymentDate.setMonth(paymentDate.getMonth() + i + 1);
            
            // Format date as M/D/YY (e.g., 4/15/26)
            const month = paymentDate.getMonth() + 1;
            const day = paymentDate.getDate();
            const year = String(paymentDate.getFullYear()).slice(-2);
            const formattedDate = `${day}/${month}/${year}`;
            
            // Calculate interest on remaining balance
            const interest = (RemainingValue * interestRate) / 100;
            
            // គណនាចំនួនប្រាក់ទាំងអស់ដែលត្រូវបង់សរុប
            const total = PriceOfMonth + interest;
            
            schedule.push({
                number: i + 1,
                date: formattedDate,
                principal: PriceOfMonth,
                interest: interest,
                total: total
            });
            
            // កាត់បន្ថយបំណុលដែលនៅសល់
            // RemainingValue = RemainingValue-principalPerMonth;
            RemainingValue -= PriceOfMonth;
        }
        
        return schedule;
    }
    
    // បង្ហាញលទ្ធផល
    function displayResults(name, amount, duration, interestRate, schedule) {
        // Clear previous results
        scheduleBody.innerHTML = '';
        
        // Calculate totals
        let totalPrincipal = 0;
        let totalInterest = 0;
        let grandTotal = 0;
        
        // បង្កើតជួរតារាង
        schedule.forEach(payment => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${payment.number}</td>
                <td>${payment.date}</td>
                <td>${formatCurrency(payment.principal)}</td>
                <td>${formatCurrency(payment.interest)}</td>
                <td>${formatCurrency(payment.total)}</td>
            `;
            scheduleBody.appendChild(row);
            
            // Add to totals
            totalPrincipal += payment.principal;
            totalInterest += payment.interest;
            grandTotal += payment.total;
        });
        
        // Update totals in table footer
        document.getElementById('totalPrincipal').innerHTML = `<strong>${formatCurrency(totalPrincipal)}</strong>`;
        document.getElementById('totalInterest').innerHTML = `<strong>${formatCurrency(totalInterest)}</strong>`;
        document.getElementById('grandTotal').innerHTML = `<strong>${formatCurrency(grandTotal)}</strong>`;
        
    
        
        resultsCard.style.display = 'block';
        
        resultsCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    
    // Format currency
    function formatCurrency(amount) {
        return amount.toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    }
    
    
    
    
    
    // Add logout confirmation
    const logoutBtn = document.querySelector('.logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            if (confirm('Are you sure you want to logout?')) {
                window.location.href = 'index.html';
            }
        });
    }
    
    // Console welcome message
    console.log('%c Loan Calculator - Reducing Balance Method Loaded! ', 'background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; font-size: 16px; padding: 8px; border-radius: 5px;');
// });