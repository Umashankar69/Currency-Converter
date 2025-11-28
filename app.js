const dropdowns = document.querySelectorAll(".dropdown select");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

// Populate dropdowns
for (let select of dropdowns) {
  for (let currCode in countryList) {
    const option = document.createElement("option");
    option.value = currCode;
    option.innerText = currCode;

    if (select.name === "from" && currCode === "USD") option.selected = true;
    if (select.name === "to" && currCode === "INR") option.selected = true;

    select.appendChild(option);
  }

  select.addEventListener("change", (e) => {
    const code = e.target.value;
    const img = e.target.parentElement.querySelector("img");
    img.src = `https://flagsapi.com/${countryList[code]}/flat/64.png`;
    updateExchangeRate();
  });
}

// Update exchange rate
const updateExchangeRate = async () => {
  let amount = document.querySelector(".amount input").value;
  if (!amount || amount < 1) amount = 1;
  document.querySelector(".amount input").value = amount;

  const fromCode = fromCurr.value.toLowerCase();
  const toCode = toCurr.value.toLowerCase();

  const URL = `https://latest.currency-api.pages.dev/v1/currencies/${fromCode}.json`;
  const response = await fetch(URL);
  const data = await response.json();

  let rate = data[fromCode][toCode];
  if (!rate) rate = 0;

  msg.innerText = `${amount} ${fromCurr.value} = ${(amount * rate).toFixed(2)} ${toCurr.value}`;
};

// Button click
document.querySelector("form button").addEventListener("click", (e) => {
  e.preventDefault();
  updateExchangeRate();
});

// On load, set flags and initial rate
window.addEventListener("load", () => {
  for (let select of dropdowns) {
    const img = select.parentElement.querySelector("img");
    img.src = `https://flagsapi.com/${countryList[select.value]}/flat/64.png`;
  }
  updateExchangeRate();
});
