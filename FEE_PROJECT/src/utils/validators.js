const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLogin({ identifier = '', password = '' }) {
  const errors = {};
  const id = identifier.trim();
  if (!id) errors.identifier = 'Enter your email or roll number';
  else if (id.includes('@') && !EMAIL_RE.test(id))
    errors.identifier = 'Enter a valid email address';
  if (!password) errors.password = 'Enter your password';
  else if (password.length < 6) errors.password = 'Password must be at least 6 characters';
  return errors;
}

export function validateRegister(v) {
  const errors = {};
  const name = v.fullname.trim();
  if (name.length < 3) errors.fullname = 'Enter your full name (at least 3 characters)';
  else if (!/^[A-Za-z .'-]+$/.test(name)) errors.fullname = 'Name can only contain letters';
  if (!/^\d{10}$/.test(v.roll.trim())) errors.roll = 'Roll number must be exactly 10 digits';
  if (!EMAIL_RE.test(v.email.trim())) errors.email = 'Enter a valid email address';
  if (!/^[6-9]\d{9}$/.test(v.phone.trim())) errors.phone = 'Enter a valid 10-digit mobile number';
  if (!v.club) errors.club = 'Please choose a club';
  if (!v.year) errors.year = 'Please choose your year';
  if (!v.pw || v.pw.length < 6) errors.pw = 'Password must be at least 6 characters';
  if (!v.terms) errors.terms = 'You must accept the code of conduct';
  return errors;
}
