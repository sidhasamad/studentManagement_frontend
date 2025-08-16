export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
};

export const validatePassword = (password) => {
  return password.length >= 6;
};

export const validateName = (name) => {
  return name.trim().length >= 2;
};

export const validatePhone = (phone) => {
  const re = /^[0-9]{10}$/;
  return re.test(phone);
};

export const validateRegisterForm = (values) => {
  const errors = {};
  
  if (!validateName(values.name)) {
    errors.name = 'Name must be at least 2 characters';
  }
  
  if (!validateEmail(values.email)) {
    errors.email = 'Invalid email address';
  }
  
  if (!validatePassword(values.password)) {
    errors.password = 'Password must be at least 6 characters';
  }
  
  if (values.phonenumber && !validatePhone(values.phonenumber)) {
    errors.phonenumber = 'Invalid phone number (10 digits required)';
  }
  
  return errors;
};

export const validateLoginForm = (values) => {
  const errors = {};
  
  if (!validateEmail(values.email)) {
    errors.email = 'Invalid email address';
  }
  
  if (!values.password) {
    errors.password = 'Password is required';
  }
  
  return errors;
};