const form = document.getElementById('registerForm');

form.addEventListener('submit', function(e) {
  e.preventDefault();

  var name = document.getElementById('name').value;
  var email = document.getElementById('email').value;
  var password = document.getElementById('password').value;
  var confirm = document.getElementById('confirm').value;

  // Reset error messages
  document.getElementById('nameErr').style.display = 'none';
  document.getElementById('emailErr').style.display = 'none';
  document.getElementById('passErr').style.display = 'none';
  document.getElementById('confirmErr').style.display = 'none';
  document.getElementById('successMsg').style.display = 'none';

  let ok = true;

  if (name == '') {
    document.getElementById('nameErr').style.display = 'block';
    ok = false;
  }

  // Simple email check
  if (email.indexOf('@') === -1) {
    document.getElementById('emailErr').style.display = 'block';
    ok = false;
  }

  if (password == '') {
    document.getElementById('passErr').style.display = 'block';
    ok = false;
  }

  if (password !== confirm || confirm === '') {
    document.getElementById('confirmErr').style.display = 'block';
    ok = false;
  }

  if (ok) {
    document.getElementById('successMsg').style.display = 'block';
    form.reset();
  }
});