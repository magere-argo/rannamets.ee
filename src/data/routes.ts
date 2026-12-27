/* Pages that exist in both languages. Header (language switch) and Base
   (hreflang) both read this list. */
const pairs: [string, string][] = [
  ['/', '/et/'],
  ['/about/', '/et/argost/'],
  ['/ambition-and-order/', '/et/ambitsioon-ja-kord/'],
  ['/contact/', '/et/contact/'],
];

export function localePair(pathname: string): { en: string; et: string } | undefined {
  const hit = pairs.find(([en, et]) => en === pathname || et === pathname);
  return hit && { en: hit[0], et: hit[1] };
}
