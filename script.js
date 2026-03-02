
// Wait until the HTML document is fully loaded before running the script
document.addEventListener("DOMContentLoaded", () => {

  // Select the color box element from the HTML
  const colorBox = document.getElementById("color-box");

  // Select the button used to change the color
  const button = document.getElementById("change-color-btn");

  // Select the paragraph where the color code will be displayed
  const colorCode = document.getElementById("color-code");

  // Function that generates a random hexadecimal color
  function getRandomColor() {

    // All possible characters used in HEX color codes
    const letters = "0123456789ABCDEF";

    // Start building the color string with '#'
    let color = "#";

    // Loop 6 times to create a 6-digit HEX color
    for (let i = 0; i < 6; i++) {

      // Add a random character from the letters string
      color += letters[Math.floor(Math.random() * 16)];
    }

    // Return the completed random color
    return color;
  }

  // Listen for a click event on the button
  button.addEventListener("click", () => {

    // Generate a new random color
    const newColor = getRandomColor();

    // Change the background color of the box
    colorBox.style.backgroundColor = newColor;

    // Display the new color code as text on the page
    colorCode.textContent = `Color: ${newColor}`;
  });

});