export function MediaSkeleton({ type }: { type: "video" | "image" }) {
  return (
    <div
      aria-hidden="true"
      className="w-full h-full rounded-md bg-bg-light dark:bg-bg-dark shadow-clay-inner dark:shadow-clay-inner-dark animate-pulse flex items-center justify-center"
    >
      <svg
        className="w-10 h-10 text-text-muted dark:text-text-dark-muted"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        {type === "video" ? (
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
          />
        ) : (
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z"
          />
        )}
      </svg>
    </div>
  );
}
