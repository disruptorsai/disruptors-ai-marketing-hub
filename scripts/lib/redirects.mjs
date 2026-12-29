/**
 * Paths that 301 elsewhere, from a Cloudflare _redirects file.
 * Commented lines are ignored so an on-hold rule stays live.
 */
import { existsSync, readFileSync } from 'node:fs';

export function redirectedPaths(file) {
  if (!file || !existsSync(file)) return new Set();
  return new Set(
    readFileSync(file, 'utf8')
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith('#'))
      .map((line) => line.split(/\s+/)[0])
      .filter(Boolean)
      .map((path) => path.toLowerCase()),
  );
}
