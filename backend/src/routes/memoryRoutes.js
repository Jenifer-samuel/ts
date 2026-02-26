import express from 'express';
import multer from 'multer';
import { requireAuth } from '../middleware/auth.js';
import { uploadAudio } from '../services/storageService.js';
import { transcribeAudio } from '../services/transcriptionService.js';
import { extractEntities } from '../services/entityService.js';
import { detectTopic, linkRelatedMemories } from '../services/memoryChainService.js';
import { Memory } from '../models/Memory.js';
import { writeFile, unlink } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 25 * 1024 * 1024 } });

router.post('/', requireAuth, upload.single('audio'), async (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'audio is required' });

  const ext = req.file.mimetype?.split('/')[1] || 'webm';
  const tempPath = `./tmp-${randomUUID()}.${ext}`;

  try {
    const audioUrl = await uploadAudio(req.file.buffer, ext);
    await writeFile(tempPath, req.file.buffer);

    const transcript = await transcribeAudio(tempPath);
    const entities = await extractEntities(transcript);
    const topic = detectTopic(transcript);

    const memory = await Memory.create({
      userId: req.user.sub,
      topic,
      title: req.body.title || topic,
      audioUrl,
      transcript,
      entities
    });

    const relatedMemoryIds = await linkRelatedMemories(memory._id, transcript);

    return res.status(201).json({ ...memory.toObject(), relatedMemoryIds });
  } finally {
    await unlink(tempPath).catch(() => {});
  }
});

router.get('/', requireAuth, async (req, res) => {
  const memories = await Memory.find({ userId: req.user.sub }).sort({ createdAt: -1 });
  res.json(memories);
});

router.get('/chain/:id', requireAuth, async (req, res) => {
  const memory = await Memory.findById(req.params.id).populate('relatedMemoryIds', 'topic title transcript userId');
  if (!memory) return res.status(404).json({ message: 'Not found' });
  res.json(memory);
});

export default router;
