// The Clove mark, "Facet": one of the page's tilted squares, carved by a circle
// into a C. Hard outside, round inside. It is one colour and takes the colour
// of the text around it.
export const CLOVE_MARK_PATH =
  "M48 0 77.76 29.76 73.095 34.425C69.054 29.248 62.756 25.92 55.68 25.92C43.486 25.92 33.6 35.806 33.6 48C33.6 60.194 43.486 70.08 55.68 70.08C62.756 70.08 69.054 66.752 73.095 61.575L77.76 66.24L48 96L0 48Z";

const WIDTH = 77.76;
const HEIGHT = 96;

export default function CloveMark({
  size = 32,
  className,
}: {
  /** Height in pixels. The mark is narrower than it is tall. */
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={(size * WIDTH) / HEIGHT}
      height={size}
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d={CLOVE_MARK_PATH} fill="currentColor" />
    </svg>
  );
}
