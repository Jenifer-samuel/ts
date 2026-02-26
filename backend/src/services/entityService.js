import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

export async function extractEntities(text) {
  const { stdout } = await execFileAsync('python3', ['scripts/entities.py', text], {
    cwd: process.cwd(),
    maxBuffer: 1024 * 1024 * 4
  });

  return JSON.parse(stdout);
}
