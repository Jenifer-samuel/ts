export default function MemoryCard({ memory, onOpen }) {
  return (
    <button className="memory-card" onClick={() => onOpen(memory)}>
      <h3>{memory.title}</h3>
      <p>{memory.topic}</p>
      <small>{new Date(memory.createdAt).toLocaleString()}</small>
    </button>
  );
}
