let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function save(){
  localStorage.setItem("expenses", JSON.stringify(expenses));
  show();
}

function addExpense(){
  let name = document.getElementById("name").value;
  let amount = document.getElementById("amount").value;
  let category = document.getElementById("category").value;
  if(name === "" || amount === "") return;
  expenses.push({name: name, amount: Number(amount), category: category});
  document.getElementById("name").value = "";
  document.getElementById("amount").value = "";
  save();
}

function deleteExpense(i){
  expenses.splice(i, 1);
  save();
}

function show(){
  let list = document.getElementById("list");
  if(!list) return;
  let total = 0;
  list.innerHTML = "";
  expenses.forEach((e, i) => {
    total += e.amount;
    let li = document.createElement("li");
    li.innerHTML = `<span>${e.name} - ${e.category}</span> <b>₹${e.amount} <span onclick="deleteExpense(${i})" style="cursor:pointer">❌</span></b>`;
    list.appendChild(li);
  });
  document.getElementById("total").innerText = "Total: ₹" + total;
}

show();
