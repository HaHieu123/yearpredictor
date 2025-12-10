// JavaScript for Logic and Animation

function predictYear() {
    const currentYearInput = document.getElementById('currentYear');
    const resultDiv = document.getElementById('result');
    const loadingSpinner = document.getElementById('loading');
    const loadingText = document.getElementById('loading-text');
    const predictButton = document.querySelector('button');

    // Get the year and ensure it's a number
    const currentYear = parseInt(currentYearInput.value);

    // 1. Basic Validation
    if (isNaN(currentYear) || currentYear < 1900 || currentYear > 3000) {
        resultDiv.innerHTML = '<span style="color: red;">Please enter a valid year (1900-3000).</span>';
        return;
    }

    // --- Start Loading Screen ---
    resultDiv.innerHTML = ''; // Clear previous result
    loadingSpinner.style.display = 'block';
    loadingText.style.display = 'block';
    predictButton.disabled = true; // Disable button
    currentYearInput.disabled = true; // Disable input

    // 2. Simulate 5.5 second AI Calculation (5500 milliseconds)
    const predictionTime = 5500; 

    setTimeout(() => {
        // 3. Calculate the result (Year + 1)
        const nextYear = currentYear + 1;

        // --- Stop Loading Screen ---
        loadingSpinner.style.display = 'none';
        loadingText.style.display = 'none';
        predictButton.disabled = false; // Enable button
        currentYearInput.disabled = false; // Enable input

        // 4. Display the final result
        resultDiv.innerHTML = `Predicted Next Year: <br> <span style="font-size: 36px; color: #007bff;">${nextYear}</span>`;
    }, predictionTime);
}