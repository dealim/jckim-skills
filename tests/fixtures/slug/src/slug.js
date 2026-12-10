export function slugify(text) {
  return text.toLowercase().replace(/\s+/g, '-');
}
