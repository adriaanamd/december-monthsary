export function PoemStanza({ lines }: { lines: readonly string[] }) {
  return (
    <p className="font-prose text-[clamp(1rem,2.4vw,1.2rem)] leading-[1.95]">
      {lines.map((line, index) => (
        <span
          className="block min-h-[1.5em] ps-[1em] -indent-[1em] wrap-break-word whitespace-pre-wrap"
          key={index}
        >
          {line}
        </span>
      ))}
    </p>
  );
}
