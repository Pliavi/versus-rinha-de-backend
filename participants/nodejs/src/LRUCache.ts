const URLLRUcache = new Set();
const CodeLRUcache = new Set();

const MAX_CACHE_SIZE = 20;

export function addToURLCache(url: string): void {
  if (URLLRUcache.size >= MAX_CACHE_SIZE) {
    // Remove the least recently used item (the first item in the Set)
    const firstKey = URLLRUcache.keys().next().value;
    URLLRUcache.delete(firstKey);
  }
  URLLRUcache.add(url);
}

export function isInURLCache(url: string): boolean {
  return URLLRUcache.has(url);
}

export function addToCodeCache(code: string): void {
  if (CodeLRUcache.size >= MAX_CACHE_SIZE) {
    // Remove the least recently used item (the first item in the Set)
    const firstKey = CodeLRUcache.keys().next().value;
    CodeLRUcache.delete(firstKey);
  }
  CodeLRUcache.add(code);
}

export function isInCodeCache(code: string): boolean {
  return CodeLRUcache.has(code);
}
