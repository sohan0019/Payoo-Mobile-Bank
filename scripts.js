// login button

document.getElementById ('btn-login').addEventListener('click', function(event){
  event.preventDefault();

  const mobileNumber = '01711167325'
  const pinNumber = '1234'

  const inputMobileNumberValue = document.getElementById('number').value
  // const inputMobileNumberConverted = parseInt(inputMobileNumberValue);

  const inputPinNumberValue = document.getElementById('pin').value
  // const inputPinNumberConverted = parseInt(inputPinNumberValue);

  if (inputMobileNumberValue === mobileNumber && inputPinNumberValue === pinNumber) {
    window.location.href = ("homepage.html");
  } else {
    alert('Incorrect Credentials.');
  }
})