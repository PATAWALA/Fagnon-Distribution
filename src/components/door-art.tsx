/** Visuel de remplacement pour la catégorie « Portes » en attendant une vraie photo. */
export function DoorArt({ className }: { className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      <div className="flex h-full w-full items-end justify-center bg-gradient-to-b from-muted to-[#e9e5df] px-6 pt-10">
        <svg viewBox="0 0 220 300" className="h-full max-h-[90%] w-auto" fill="none">
          <rect x="20" y="10" width="180" height="290" rx="10" fill="#2b2b2b" />
          <rect x="34" y="24" width="152" height="276" rx="6" fill="#3a3a3d" />
          <rect x="48" y="40" width="58" height="104" rx="4" fill="#2f2f32" />
          <rect x="114" y="40" width="58" height="104" rx="4" fill="#2f2f32" />
          <rect x="48" y="156" width="58" height="120" rx="4" fill="#2f2f32" />
          <rect x="114" y="156" width="58" height="120" rx="4" fill="#2f2f32" />
          <rect x="150" y="150" width="8" height="40" rx="4" fill="#c8101a" />
        </svg>
      </div>
    </div>
  );
}
