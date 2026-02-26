import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import client from '../api/client';

export default function MemoryChainPage() {
  const { id } = useParams();
  const [memory, setMemory] = useState(null);

  useEffect(() => {
    client.get(`/memories/chain/${id}`).then(({ data }) => setMemory(data));
  }, [id]);

  if (!memory) return <main className="panel">Loading chain…</main>;

  return (
    <main className="panel">
      <h2>Memory Chain View</h2>
      <p>Center Memory: {memory.title}</p>
      <div className="chain">
        <div className="node center">{memory.topic}</div>
        {(memory.relatedMemoryIds || []).map((m) => <div className="node" key={m._id}>{m.topic}</div>)}
      </div>
    </main>
  );
}
