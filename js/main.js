// Rule (a): Welcoming pop-up window only on the top (index) page
function showWelcomePopup() {
  alert("Welcome to Petal & Stem Flower Shop! Explore our fresh seasonal blooms and try our custom bouquet calculator.");
}

// Rule (c): Custom interactive JS function taking user input on index.html
function calculateBouquet(event) {
  event.preventDefault();

  const recipient = document.getElementById("recipientName").value.trim();
  const flowerSelect = document.getElementById("flowerType");
  const pricePerStem = parseFloat(flowerSelect.value);
  const flowerName = flowerSelect.options[flowerSelect.selectedIndex].text.split(" (")[0];
  const stems = parseInt(document.getElementById("stemCount").value, 10);

  if (!recipient || isNaN(stems) || stems < 3) {
    alert("Please enter a recipient name and at least 3 stems.");
    return;
  }

  const wrappingFee = 6.0;
  const total = (pricePerStem * stems + wrappingFee).toFixed(2);
  const resultBox = document.getElementById("estimatorResult");

  resultBox.style.display = "block";
  resultBox.innerHTML = `
    <strong>Order Summary for ${recipient}:</strong><br>
    ${stems} stems of <em>${flowerName}</em> + Kraft Paper &amp; Silk Ribbon Wrapping ($6.00)<br>
    <strong>Estimated Total: $${total}</strong><br>
    <em>Gift Note Preview:</em> "Dear ${recipient}, wishing you a day as bright as these ${flowerName.toLowerCase()}!"
  `;
}
