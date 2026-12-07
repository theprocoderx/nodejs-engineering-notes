export function normalizeUser(user) {
  const normalizedName = user.name
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase()
    .replace(/\b\p{L}/gu, (character) => character.toUpperCase());

  return {
    id: user.id,
    name: normalizedName,
    active: user.active,
  };
}
