export default function Marquee({ text = 'ILLUSTRATION · CHARACTER DESIGN · STORYBOARDS · ' }) {
  return (
    <div className="overflow-hidden whitespace-nowrap border-y border-ink/10 py-4">
      <div className="inline-block animate-marquee font-display text-2xl">
        {text.repeat(4)}
      </div>
    </div>
  );
}