import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import client from '../api/client';
import MemoryCard from '../components/MemoryCard';

export default function DashboardPage() {
  const [memories, setMemories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    client.get('/memories').then(({ data }) => setMemories(data));
  }, []);

  return (
    <main className="panel">
      <header className="stack-row">
        <h2>Your Digital Life Story</h2>
        <button className="primary huge" onClick={() => navigate('/record')}>Record a Memory</button>
      </header>
      <section className="grid">
        {memories.map((memory) => <MemoryCard key={memory._id} memory={memory} onOpen={() => navigate(`/story/${memory._id}`)} />)}
      </section>
    </main>
  );
}
