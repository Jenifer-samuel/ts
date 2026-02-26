export default function Waveform({ active }) {
  return (
    <div className={`waveform ${active ? 'active' : ''}`} aria-hidden>
      {Array.from({ length: 20 }).map((_, index) => (
        <span key={index} style={{ animationDelay: `${index * 0.07}s` }} />
      ))}
    </div>
  );
}
