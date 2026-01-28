//State
const bank = [];
const odds = [];
const evens = [];

function addToBank(deposit) {
  bank.push(deposit);
  render();
}

function sort() {
  const deposit = bank.shift();
  if (deposit % 2 === 0) {
    evens.push(deposit);
  } else {
    odds.push(deposit);
  }
}

function sortOne() {
  sort();
  render();
}

function sortAll() {
  while (bank.length) {
    sort();
  }
  render();
}

//Components
function NumberForm() {
  const $form = document.createElement("form");
  $form.innerHTML = `
    <label>
      Deposit a number into the Bank
      <input name="deposit" type="number"/>
    </label>
    <button type="submit" data-action="add">Deposit</button>
    <button type="submit" data-action="sortOne">Sort One</button>
    <button type="submit" data-action="sortAll">Sort All</button>
  `;

  $form.addEventListener("submit", (event) => {
    event.preventDefault();
    const action = event.submitter.dataset.action;
    if (action === "add") {
      const data = new FormData($form);
      const deposit = data.get("deposit");

      if (deposit === null || deposit === "") return;
      addToBank(+deposit);
    } else if (action === "sortOne") {
      sortOne();
    } else if (action === "sortAll") {
      sortAll();
    }
  });

  return $form;
}

function NumberInBank(n) {
  const $span = document.createElement("span");
  $span.textContent = n;
  return $span;
}

function NumberBank(label, numbers) {
  const $bank = document.createElement("section");
  $bank.classList.add("bank");
  $bank.innerHTML = `
    <h2>${label}</h2>
    <output></output>
  `;

  const $numbers = numbers.map(NumberInBank);
  $bank.querySelector("output").replaceChildren(...$numbers);

  return $bank;
}

function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = `
    <h1>Odds and Evens</h1>
    <NumberForm></NumberForm>
    <NumberBank id="bank"></NumberBank>
    <NumberBank id="odds"></NumberBank>
    <NumberBank id="evens"></NumberBank>
  `;
  $app.querySelector("NumberForm").replaceWith(NumberForm());
  $app.querySelector("NumberBank#bank").replaceWith(NumberBank("Bank", bank));
  $app.querySelector("NumberBank#odds").replaceWith(NumberBank("Odds", odds));
  $app
    .querySelector("NumberBank#evens")
    .replaceWith(NumberBank("Evens", evens));
}
render();
