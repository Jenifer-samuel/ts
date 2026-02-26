import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import client from '../api/client';

export default function LifeStoryPage() {
  const { id } = useParams();
  const [memory, setMemory] = useState(null);

  useEffect(() => {
    client.get(`/memories/chain/${id}`).then(({ data }) => setMemory(data));
  }, [id]);

  if (!memory) return <main className="panel">Loading…</main>;

  return (
    <main className="panel">
      <h2>{memory.title}</h2>
      <p className="topic">Topic: {memory.topic}</p>
      <audio controls src={memory.audioUrl} />
      <article>{memory.transcript}</article>
      <div className="tags">
        {memory.entities.people.map((p) => <span key={`p-${p}`}>👤 {p}</span>)}
        {memory.entities.places.map((p) => <span key={`l-${p}`}>📍 {p}</span>)}
        {memory.entities.dates.map((d) => <span key={`d-${d}`}>📅 {d}</span>)}
      </div>
      <h3>Connected Memories</h3>
      <ul>
        {(memory.relatedMemoryIds || []).map((entry) => (
          <li key={entry._id}><Link to={`/story/${entry._id}`}>{entry.title || entry.topic}</Link></li>
        ))}
      </ul>
    </main>
  );
}
