import { existsSync } from 'node:fs';
import { join } from 'node:path';

const file = 'resume.pdf';

export function resumeHref() {
  // Only the approved portfolio copy belongs at this path.
  return existsSync(join(process.cwd(), 'public', file)) ? '/' + file : undefined;
}
