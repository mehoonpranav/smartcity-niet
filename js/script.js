function validateForm() {
  var name = document.forms["enquiry"]["fullname"].value.trim();
  var email = document.forms["enquiry"]["email"].value.trim();
  var phone = document.forms["enquiry"]["phone"].value.trim();

  if (name == "") {
    alert("Please enter your name.");
    return false;
  }
  if (email.indexOf("@") == -1 || email.indexOf(".") == -1) {
    alert("Please enter a valid email address.");
    return false;
  }
  if (phone.length != 10 || isNaN(phone)) {
    alert("Phone number should be 10 digits.");
    return false;
  }
  alert("Form validated successfully. This is a demo; no data is sent.");
  return false;
}

function showDate() {
  var today = document.getElementById("today");
  if (today) {
    today.innerHTML = new Date().toDateString();
  }
}

function confirmLeave() {
  return confirm("Open the external website?");
}

function scrollToTop() {
  window.scrollTo(0, 0);
}
