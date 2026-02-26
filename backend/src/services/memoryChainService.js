import natural from 'natural';
import { Memory } from '../models/Memory.js';

const tfidf = new natural.TfIdf();

export function detectTopic(transcript) {
  const sentences = transcript.split(/[.!?]/).map((s) => s.trim()).filter(Boolean);
  const seed = sentences[0] || transcript;
  return seed.split(' ').slice(0, 8).join(' ');
}

export async function linkRelatedMemories(memoryId, transcript) {
  const candidates = await Memory.find({ _id: { $ne: memoryId } }).select('_id transcript').limit(100);

  tfidf.addDocument(transcript);
  candidates.forEach((m) => tfidf.addDocument(m.transcript));

  const scores = candidates
    .map((candidate, index) => {
      const score = natural.JaroWinklerDistance(transcript.slice(0, 300), candidate.transcript.slice(0, 300)) + (tfidf.tfidf(transcript, index + 1) / 100);
      return { id: candidate._id, score };
    })
    .filter((entry) => entry.score > 0.2)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map((entry) => entry.id);

  await Memory.findByIdAndUpdate(memoryId, { relatedMemoryIds: scores });
  return scores;
}
