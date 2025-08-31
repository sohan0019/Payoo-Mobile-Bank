const pinFixed = 1234;
const transactionData = []

//function to get input values
function getInputValueNumber (id) {
  const valueNum = parseInt(document.getElementById(id).value)
  return valueNum
}

function getInputValue (id) {
  const value = document.getElementById(id).value;
  return value;
}

function getInnerText (id) {
  const value = parseInt(document.getElementById(id).innerText)
  return value;
}

function setInnerText(id) {
  document.getElementById('available-balance').innerText = id;
}

// toggle function

function Toggle (value) {
  const forms = document.getElementsByClassName('form')
  for (const form of forms) {
    form.style.display = 'none'
  }
  document.getElementById(value).style.display = 'block';
}

//Toggle button

function ToggleBtn(value) {
  const btnsSelect = document.getElementsByClassName('btn-select')
  for (const btn of btnsSelect) {
    btn.classList.remove("border-[#0874f2]", "bg-[#0874f20d]");
    btn.classList.add("border-gray-400");
  }
  document.getElementById(value).classList.add("border-[#0874f2]", "bg-[#0874f20d]");
  document.getElementById(value).classList.remove("border-gray-400");
}


//Add Money
document.getElementById('btn-add-money').addEventListener('click', function(event) {
  event.preventDefault();
  
  const bank = getInputValue('bank-name')
  const accountNumber = getInputValue('account-number')
  const amount = getInputValueNumber('add-amount')
  const pin = getInputValueNumber('pin-number')

  // const availableBalance = parseInt(document.getElementById('available-balance').innerText)
  const availableBalance = getInnerText('available-balance');

  if (accountNumber.length !== 11) {
    alert('Incorrect Account Number.');
    return;
  }
  if (amount <=0 ) {
    alert('Invalid Amount');
    return;
  }
  if (pin !== pinFixed) {
    alert('Incorrect Pin.');
    return;
  }

  const totalAvailableBalance = availableBalance + amount;
  // document.getElementById('available-balance').innerText = totalAvailableBalance;
  setInnerText(totalAvailableBalance);

  const data = {
    image: "./assets/wallet1.png",
    name: 'Add Money',
    date: new Date().toLocaleTimeString()
  }

  transactionData.push(data);
})

//CashOut
document.getElementById('btn-withdraw').addEventListener('click', function(event) {
  event.preventDefault();

  const agentNumber = getInputValue('agent-number')
  const amount = getInputValueNumber('withdraw-amount')
  const pin = getInputValueNumber('pin_number')
  const availableBalance = getInnerText('available-balance')

  if (agentNumber.length !== 11) {
    alert('Incorrect Agent Number.');
    return;
  }
  if (amount <= 0 || amount > availableBalance) {
    alert('Invalid Amount');
    return;
  }
  if (pin !== pinFixed) {
    alert('Incorrect Pin.')
    return;
  }

  const totalAvailableBalance = availableBalance - amount;
  setInnerText(totalAvailableBalance);

  const data = {
    image: "./assets/send1.png",
    name: 'Cash Out',
    date: new Date().toLocaleTimeString()
  }

  transactionData.push(data);
})

//Transfer money
document.getElementById('btn-transferMoney').addEventListener('click', function(event){
  event.preventDefault();

  const userAccNumber = getInputValue('userAcc-number');
  const amount = getInputValueNumber('Transfer-amount');
  const pin = getInputValueNumber('pinNumber');
  const availableBalance = getInnerText('available-balance');

  if (userAccNumber.length !== 11) {
    alert("Incorrect Account Number");
    return;
  }
   if (amount <= 0 || amount > availableBalance) {
    alert('Invalid Amount');
    return;
  }
  if (pin !== pinFixed) {
    alert('Incorrect Pin.')
    return;
  }

  const totalAvailableBalance = availableBalance - amount;
  setInnerText(totalAvailableBalance);

  const data = {
    image: "./assets/money1.png",
    name: 'Transfer Money',
    date: new Date().toLocaleTimeString(),
  }
  transactionData.push(data);
})

//Get Coupon
document.getElementById('btn-get-bonus').addEventListener('click', function(event) {
  event.preventDefault();

  const coupon = getInputValue('coupon');
  const availableBalance = getInnerText('available-balance');

  if (coupon.length > 0) {
    setInnerText(availableBalance + (availableBalance * 10 / 100));
  } else {
    alert("Invalid Coupon")
  }

  const data = {
    image: "./assets/transaction1.png",
    name: 'Coupon',
    date: new Date().toLocaleTimeString(),
  }
  transactionData.push(data);
})
//Pay Bill
document.getElementById('btn-pay-bill').addEventListener('click', function(event){
  event.preventDefault();

  const accNum = getInputValue('pay-account-number');
  const amount = getInputValueNumber('pay-amount');
  const pin = getInputValueNumber('Pin-Number');

  const availableBalance = getInnerText('available-balance');

  if (accNum.length !== 11) {
    alert("Incorrect Account Number");
    return;
  }
   if (amount <= 0 || amount > availableBalance) {
    alert('Invalid Amount');
    return;
  }
  if (pin !== pinFixed) {
    alert('Incorrect Pin.')
    return;
  }

  const totalAvailableBalance = availableBalance - amount;
  setInnerText(totalAvailableBalance);

  const data = {
    image: "./assets/purse1.png",
    name: 'Pay Bill',
    date: new Date().toLocaleTimeString(),
  }
  transactionData.push(data);
})


document.getElementById('btn-transactions').addEventListener('click', function() {
  const transactionContainer = document.getElementById('transaction-container')
  transactionContainer.innerText = '';  

  for (const data of transactionData) {
    const div = document.createElement('div');
    div.innerHTML = `
      <div class="mt-3 bg-white rounded-xl p-3 flex justify-between items-center">
          <div class="flex items-center">
            <div class="p-3 rounded-full bg-[#f4f5f7]">
              <img class="" src=${data.image} alt="">
            </div>
            <div class="ml-4">
              <h3>${data.name}</h3>
              <p class="text-xs">${data.date}</p>
            </div>
          </div>
          <i class="fa-solid fa-ellipsis-vertical"></i>
      </div>
    `
    transactionContainer.appendChild(div);

  }
})


// Toggle Feature

document.getElementById('btn-cashOut').addEventListener('click', function(){
  // document.getElementById('add-money-parent').style.display = 'none';
  // document.getElementById('cashOut-parent').style.display = 'block';

  // const forms = document.getElementsByClassName('form')
  // for (const form of forms) {
  //   form.style.display = 'none'
  // }
  // document.getElementById('cashOut-parent').style.display = 'block';

  Toggle('cashOut-parent');
  ToggleBtn ('btn-cashOut');
})

document.getElementById('btn-add').addEventListener('click', function() {
  // document.getElementById('cashOut-parent').style.display = 'none';
  // document.getElementById('add-money-parent').style.display = 'block';

  // const forms = document.getElementsByClassName('form')
  // for (const form of forms) {
  //   form.style.display = 'none'
  // }
  // document.getElementById('add-money-parent').style.display = 'block';

  Toggle('add-money-parent');

  // const btnsSelect = document.getElementsByClassName('btn-select')
  // for (const btn of btnsSelect) {
  //   btn.classList.remove("border-[#0874f2]", "bg-[#0874f20d]")
  // }
  // document.getElementById('btn-add').classList.add("border-[#0874f2]", "bg-[#0874f20d]");
  // document.getElementById('btn-add').classList.remove("border-gray-400");

  ToggleBtn ('btn-add');

})

document.getElementById('btn-transfer').addEventListener('click', function() {
  Toggle('transfer-money-parent');
  ToggleBtn('btn-transfer');
})

document.getElementById('btn-getBonus').addEventListener('click', function() {
  Toggle('get-bonus-parent');
  ToggleBtn('btn-getBonus');
})

document.getElementById('btn-payBill').addEventListener('click', function() {
  Toggle('pay-bill-parent');
  ToggleBtn('btn-payBill');
})

document.getElementById('btn-transactions').addEventListener('click', function() {
  Toggle('transactions-parent');
  ToggleBtn('btn-transactions');
})


//Logout

document.getElementById('logout').addEventListener('click', function(event){
  event.preventDefault();

  window.location.href = ("index.html");
})