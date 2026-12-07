export function validateUser(user) {
  const errors = [];

  if (user === null || typeof user !== 'object' || Array.isArray(user)) {
    return ['Record must be a JSON object.'];
  }

  if (!Number.isInteger(user.id) || user.id <= 0) {
    errors.push('id must be a positive integer.');
  }

  if (typeof user.name !== 'string' || !user.name.trim()) {
    errors.push('name must be a non-empty string.');
  }

  if (typeof user.active !== 'boolean') {
    errors.push('active must be a boolean.');
  }

  return errors;
}
