export const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

export const isValidPhone = (value) => /^\+?[0-9]{7,15}$/.test(value.replace(/[\s-]/g, ''));

export const isEmailOrPhone = (value) => isValidEmail(value) || isValidPhone(value);

export const isValidPassword = (value) => value.length >= 8;

export const isValidUsername = (value) => /^[a-zA-Z0-9_.]{3,20}$/.test(value);

export const passwordsMatch = (password, confirmPassword) =>
  password.trim().length > 0 && password.trim() === confirmPassword.trim();
