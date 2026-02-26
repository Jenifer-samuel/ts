import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import client from '../api/client';
import Waveform from '../components/Waveform';
import { useRecorder } from '../hooks/useRecorder';

export default function RecordPage() {
  const { status, audioBlob, startRecording, stopRecording, setStatus } = useRecorder();
  const [title, setTitle] = useState('');
  const navigate = useNavigate();

  async function saveMemory() {
    if (!audioBlob) return;

    const formData = new FormData();
    formData.append('title', title || 'Untitled memory');
    formData.append('audio', audioBlob, 'memory.webm');

    setStatus('saving');
    const { data } = await client.post('/memories', formData);
    setStatus('completed');
    navigate(`/story/${data._id}`);
  }

  return (
    <main className="panel">
      <h2>Record Memory</h2>
      <input placeholder="Title this memory" value={title} onChange={(e) => setTitle(e.target.value)} />
      <Waveform active={status === 'recording'} />
      <div className="stack-row">
        {status !== 'recording' ? (
          <button className="primary huge" onClick={startRecording}>Start Recording</button>
        ) : (
          <button className="danger huge" onClick={stopRecording}>Stop Recording</button>
        )}
        <button className="primary" onClick={saveMemory} disabled={!audioBlob || status === 'saving'}>Save Memory</button>
      </div>
      <p aria-live="polite">
        {status === 'recording' && 'Recording…'}
        {status === 'saving' && 'Saving…'}
        {status === 'completed' && 'Completed.'}
      </p>
    </main>
  );
}
