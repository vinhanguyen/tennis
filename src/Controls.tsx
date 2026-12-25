import { Point } from "./point";

type ControlsProps = {
  point: Point;
  onPoint: (winner: 1|2) => void;
  onUndo: () => void;
  onStartTiebreak: () => void;
  onStopTiebreak: () => void;
  onToggleServe: () => void;
  onToggleNoAd: () => void;
  onNewSet: () => void;
  onReset: () => void;
};

export default function Controls({
  point: {tiebreak, games, points},
  onPoint,
  onUndo,
  onStartTiebreak,
  onStopTiebreak,
  onToggleServe,
  onToggleNoAd,
  onNewSet,
  onReset,
}: ControlsProps) {
  const gamesPlayed = games.reduce((sum, g) => sum + g, 0);
  const pointsPlayed = points.reduce((sum, p) => sum + p, 0);
  const newGame = pointsPlayed === 0;
  const newSet = newGame && gamesPlayed === 0;
  const tied = Math.abs(points[0] - points[1]) >= 2;

  return (
    <footer>
      <button onClick={() => onPoint(1)}>🟥</button>
      <button onClick={onUndo}>↩</button>
      <button onClick={() => onPoint(2)}>🟦</button>
      {!tiebreak ? (
        <button disabled={!newGame} onClick={onStartTiebreak}>Start Tiebreak</button>
      ) : (
        <button disabled={!tied} onClick={onStopTiebreak}>Stop Tiebreak</button>
      )}
      <button disabled={!newSet || tiebreak} onClick={onToggleServe}>Toggle Serve</button>
      <button disabled={!newSet} onClick={onToggleNoAd}>Toggle Format</button>
      <button onClick={onNewSet}>New Set</button>
      <button onClick={onReset}>Reset</button>
    </footer>
  );
}
