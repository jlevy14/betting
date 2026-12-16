// Purely decorative, maximum-cheese Christmas junk: drifting snowflakes and
// a couple of Santas sleighing across the screen. Only ever rendered when
// the Christmas skin is active (see isChristmasActive()).
export function ChristmasDecor() {
  return (
    <div className="xmas-decor" aria-hidden="true">
      <span className="xmas-flake xmas-flake-1">&#10052;&#65039;</span>
      <span className="xmas-flake xmas-flake-2">&#10052;&#65039;</span>
      <span className="xmas-flake xmas-flake-3">&#10052;&#65039;</span>
      <span className="xmas-flake xmas-flake-4">&#10052;&#65039;</span>
      <span className="xmas-flake xmas-flake-5">&#10052;&#65039;</span>
      <span className="xmas-santa xmas-santa-1">&#127877;</span>
      <span className="xmas-santa xmas-santa-2">&#127877;</span>
    </div>
  );
}
