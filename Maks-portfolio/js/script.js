function validate() {
  // Check Name
  if (document.myForm.Name.value == "") {
    alert("Please provide your name!");

    document.myForm.Name.focus();

    return false;
  }

  // Check Email
  if (document.myForm.Email.value == "") {
    alert("Please provide your Email!");

    document.myForm.Email.focus();

    return false;
  }

  // Check Message
  if (document.myForm.Message.value == "") {
    alert("Please provide your Message!");

    document.myForm.Message.focus();

    return false;
  }

  alert("Your form has been submitted successfully!");

  return true;
}
