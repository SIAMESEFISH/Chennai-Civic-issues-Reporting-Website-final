export function validatePassword(password) {
  if (typeof password !== "string") {
    return "Password is required";
  }
  if (password.length < 8) {
    return "Password must be at least 8 characters";
  }
  if (!/[A-Z]/.test(password)) {
    return "Password must include an uppercase letter";
  }
  if (!/[a-z]/.test(password)) {
    return "Password must include a lowercase letter";
  }
  if (!/[0-9]/.test(password)) {
    return "Password must include a number";
  }
  return null;
}

export function validateRequiredFields(body, fields) {
  const missing = fields.filter(field => {
    const value = body[field];
    return value === undefined || value === null || String(value).trim() === "";
  });
  return missing;
}
