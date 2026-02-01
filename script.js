// Button
let clearBTN = document.getElementById('btn-reset');
let submitBTN = document.getElementById('btn-submit');
// Button 

// Input
let mortBox = document.getElementById('mortgage-amount');
let mortTerm = document.getElementById('mortgage-term');
let rateBox = document.getElementById('interest-rate');
let typePayment = document.getElementById('repayment');
let typeInterest = document.getElementById('interest-only');

const form = document.querySelector('.calculator');

form.addEventListener("submit", function(event) {
event.preventDefault();

let P = parseFloat(mortBox.value);
let n = parseFloat(mortTerm.value) * 12;
let r = (parseFloat(rateBox.value) / 100) / 12;

let monthly = 0;
let total = 0;

if (typePayment.checked) {
        let x = Math.pow(1 + r, n); 
        monthly = (P * r * x) / (x - 1);
        total = monthly * n;
    } else if (typeInterest.checked) {
        monthly = P * r;
        total = (monthly * n) + P;
    }

    console.log("Hasil Bulanan:", monthly);


    const resultSection = document.querySelector('.result-section');


resultSection.innerHTML = `
    <div class="result-card">
        <div class="monthly-box">
            <p class="label-muted">Your monthly repayments</p>
            <h1 class="amount-lime">£${monthly.toLocaleString(undefined, {minimumFractionDigits: 2})}</h1>
        </div>
        
        <div class="divider"></div>

        <div class="total-box">
            <p class="label-muted">Total you'll repay over the term</p>
            <h3 class="amount-white">£${total.toLocaleString(undefined, {minimumFractionDigits: 2})}</h3>
        </div>
    </div>
`;


    clearBTN.addEventListener("click", function() {
    form.reset();

 
    resultSection.innerHTML = `
        <img src="illustration-empty.png" alt="result">
        <h2 class="result-view">Results shown here</h2>
        <p>Complete the form and click "calculate repayments" to see what your monthly repayments would be.</p>
    `;
});

});



