 function convertTemperature() 
        {
            const fahrenheitInput = document.getElementById('fahrenheit').value;
            const celsiusInput = document.getElementById('celsius').value;
            const resultBox = document.getElementById('result');
            const alertBox = document.getElementById('alert');

            // Clear previous result
            resultBox.textContent = '';

            if (fahrenheitInput && celsiusInput) {
                // Both fields are filled
          alert("please fill only one field")
                return;
            }

            if (fahrenheitInput) {
                // Convert Fahrenheit to Celsius
                const celsius = ((fahrenheitInput - 32) * 5) / 9;
                resultBox.textContent = `${fahrenheitInput}°F = ${celsius.toFixed(2)}°C`;
            } else if (celsiusInput) {
                // Convert Celsius to Fahrenheit
                const fahrenheit = (celsiusInput * 9) / 5 + 32;
                resultBox.textContent = `${celsiusInput}°C = ${fahrenheit.toFixed(2)}°F`;
            } else {
                // No input provided
                resultBox.textContent = 'Please enter a value to convert.';
            }
        }