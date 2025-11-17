document.addEventListener('DOMContentLoaded', () => {
    const numberInput = document.getElementById('numberInput');
    const generateBtn = document.getElementById('generateBtn');
    const tableOutput = document.getElementById('tableOutput');
/*This line adds an event listener to the generateBtn. It tells the browser: "When a user clicks this button, run the function specified inside the parentheses" [1]. The code within this function handles all the logic for generating the table.*/

    generateBtn.addEventListener('click', () => {
        const number = parseInt(numberInput.value);//	When the button is clicked, this line gets the current value (text) entered in the numberInput field and converts it from a text string into an integer (a whole number) using the parseInt() function [1]
        if (isNaN(number) || number <= 0) {
            tableOutput.innerHTML = '<p style="color: red;">Please enter a valid positive number.</p>';
            return;
        }

        tableOutput.innerHTML = ''; // Clear previous table. If the input is valid, this line clears any previous content within the tableOutput area, preparing it for the new results [1]
        for (let i = 1; i <= 12; i++) {
            const result = number * i;// 	Inside the loop, this line calculates the current multiplication result (e.g., number × 1, then number × 2, up to number × 10) [1]
            const p = document.createElement('p');//This creates a new HTML paragraph element (<p>) in memory for each line of the table [1
            p.textContent = `${number} × ${i} = ${result}`;// 
            tableOutput.appendChild(p);
        }
    });//	This is a for loop that runs exactly 10 times. The variable i starts at 1, increases by 1 each iteration (i++), and stops once it passes 10 [1
});
/*DOMContentLoaded is a JavaScript event that fires on the document object when the initial HTML document has been completely loaded and parsed by the browser. This means that the Document Object Model (DOM) tree is fully constructed and available for manipulation by JavaScript.
Key characteristics of DOMContentLoaded:
HTML parsed: The browser has finished reading and understanding the HTML structure.
Deferred scripts executed: Any scripts marked with defer or type="module" have been downloaded and executed.
Does not wait for all resources: Unlike the load event, DOMContentLoaded does not wait for external resources like images, stylesheets (unless they are blocking deferred scripts), and subframes to finish loading.
Allows early JavaScript execution: It provides an opportunity to run JavaScript code as soon as the DOM is ready, which is often beneficial for interactivity and performance, as it avoids waiting for potentially slow-loading assets.*/