/** Desenho das metades ocupadas. */
export function Disco({ esq, dir, grande }: { esq: boolean; dir: boolean; grande?: boolean }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={grande ? 'size-6' : 'size-5'}>
      <circle cx="10" cy="10" r="9" fill="currentColor" opacity=".25" />
      {esq && <path d="M10 1a9 9 0 0 0 0 18z" fill="currentColor" />}
      {dir && <path d="M10 1a9 9 0 0 1 0 18z" fill="currentColor" />}
    </svg>
  );
}
