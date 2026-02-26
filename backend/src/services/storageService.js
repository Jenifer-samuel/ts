import { randomUUID } from 'node:crypto';
import { getBucket } from '../config/firebase.js';

export async function uploadAudio(buffer, extension = 'webm') {
  const filename = `memories/${randomUUID()}.${extension}`;
  const file = getBucket().file(filename);

  await file.save(buffer, {
    metadata: { contentType: `audio/${extension}` },
    public: true,
    validation: 'md5'
  });

  return `https://storage.googleapis.com/${getBucket().name}/${filename}`;
}
