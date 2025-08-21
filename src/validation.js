export const validators = {
  name: /^[A-Za-z ]+$/, // Only letters and spaces
  username: /^(?=.*[A-Za-z])(?=.*[0-9])(?=.*[._-])[A-Za-z0-9._-]+$/, 
  password: /^[A-Za-z0-9._-]+$/, // Letters, numbers, ., _, -
  email: /^[a-zA-Z0-9._%+-]+@gmail\.com$/, // Only Gmail addresses
  phone: /^\+\d{1,3}\d{10}$/,  // e.g. +911234567890
};
