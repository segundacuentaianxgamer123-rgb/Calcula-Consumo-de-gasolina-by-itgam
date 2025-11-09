const form = document.getElementById("gasForm");
const result = document.getElementById("gasResult");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const distance = parseFloat(document.getElementById("distance").value);
  const efficiency = parseFloat(document.getElementById("efficiency").value);
  const price = parseFloat(document.getElementById("price").value);

  const liters = distance / efficiency;
  const cost = liters * price;

  result.innerHTML = `
    <p>🚗 Litros necesarios: <strong>${liters.toFixed(2)} L</strong></p>
    <p>💸 Costo estimado: <strong>$${cost.toFixed(2)} MXN</strong></p>
  `;
});
