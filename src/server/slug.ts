export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export async function ensureUniqueSlug(
  slug: string,
  checkFunction: (slug: string, excludeId?: number) => Promise<boolean>,
  excludeId?: number
): Promise<string> {
  if (!await checkFunction(slug, excludeId)) {
    return slug;
  }

  let counter = 1;
  let newSlug: string;
  while (counter <= 100) {
    newSlug = `${slug}-${counter}`;
    if (!await checkFunction(newSlug, excludeId)) {
      return newSlug;
    }
    counter++;
  }

  throw new Error('Could not generate unique slug');
}
