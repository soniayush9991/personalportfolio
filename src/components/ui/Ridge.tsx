/** The one decorative motif: a quiet mountain ridge taken from the design references. */
export default function Ridge({ tone = "light", className = "" }: { tone?: "light" | "dark"; className?: string }) {
  const [back, front] = tone === "light" ? ["#DCE6FF", "#EDF2FF"] : ["#2A3A57", "#16213A"];
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 1200 220" preserveAspectRatio="none" className={`pointer-events-none absolute bottom-0 right-0 w-full ${className}`}>
      <path fill={back} d="M0 220V170l110-48 60 26 120-96 52 40 46-20 96 82 108-34 94 40 130-118 38 30 40-52 62 70 70 24 84-44 90 60v110z" />
      <path fill={front} d="M0 220v-24l150-40 90 28 130-52 110 58 140-26 100 30 150-60 90 38 110-30 130 50v28z" />
    </svg>
  );
}
