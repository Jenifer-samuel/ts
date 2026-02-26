import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

export async function transcribeAudio(localPath) {
  const { stdout } = await execFileAsync('python3', ['scripts/transcribe.py', localPath], {
    cwd: process.cwd()
  });

  const transcript = stdout.trim();
  if (!transcript) {
    throw new Error('Whisper transcription returned empty text.');
  }

  return transcript;
}
