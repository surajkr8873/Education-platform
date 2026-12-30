import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Brain,
  Calculator,
  Cpu,
  Crown,
  Play,
  RotateCcw,
  Sparkles,
  Timer,
  Trophy,
  Undo2,
  User,
  Zap,
} from "lucide-react";
import { PageTitle } from "./Learning";
import { ChessPieceSvg } from "./ChessPiecesSvg";
import { accountStorage } from "./session";

const GAMES = [
  { id: "chess", label: "Chess", tag: "Strategy · You vs CPU", icon: Crown },
  { id: "math", label: "Math Sprint", tag: "Mental Speed", icon: Calculator },
  { id: "tictactoe", label: "Tic-Tac-Toe", tag: "Tactics vs CPU", icon: Zap },
  { id: "memory", label: "Memory Flip", tag: "3D Recall", icon: Sparkles },
];

/* ==========================================================================
   1. REAL TOURNAMENT CHESS (Sculpted 3D Pieces + 60fps Piece Gliding + Themes)
   ========================================================================== */
const PIECE_VALUE = { P: 100, N: 320, B: 330, R: 500, Q: 900, K: 20000 };
const PIECE_POINTS = { P: 1, N: 3, B: 3, R: 5, Q: 9, K: 0 };
const PIECE_NAMES = {
  P: "Pawn",
  N: "Knight",
  B: "Bishop",
  R: "Rook",
  Q: "Queen",
  K: "King",
};
const FILES = ["a", "b", "c", "d", "e", "f", "g", "h"];

const CHESS_THEMES = [
  { id: "walnut", label: "Walnut" },
  { id: "emerald", label: "Emerald" },
  { id: "slate", label: "Marble" },
];

function createInitialChessBoard() {
  const b = Array.from({ length: 8 }, () => Array(8).fill(null));
  const back = ["R", "N", "B", "Q", "K", "B", "N", "R"];
  for (let c = 0; c < 8; c++) {
    b[0][c] = `b${back[c]}`;
    b[1][c] = "bP";
    b[6][c] = "wP";
    b[7][c] = `w${back[c]}`;
  }
  return b;
}

function cloneBoard(board) {
  return board.map((row) => [...row]);
}

function inBounds(r, c) {
  return r >= 0 && r < 8 && c >= 0 && c < 8;
}

function isSquareAttacked(board, tr, tc, byColor) {
  const pawnDir = byColor === "w" ? 1 : -1;
  for (const dc of [-1, 1]) {
    const pr = tr + pawnDir;
    const pc = tc + dc;
    if (inBounds(pr, pc) && board[pr][pc] === `${byColor}P`) return true;
  }
  for (const [dr, dc] of [
    [-2, -1], [-2, 1], [-1, -2], [-1, 2],
    [1, -2], [1, 2], [2, -1], [2, 1],
  ]) {
    const nr = tr + dr;
    const nc = tc + dc;
    if (inBounds(nr, nc) && board[nr][nc] === `${byColor}N`) return true;
  }
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (!dr && !dc) continue;
      const kr = tr + dr;
      const kc = tc + dc;
      if (inBounds(kr, kc) && board[kr][kc] === `${byColor}K`) return true;
    }
  }
  for (const [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
    let r = tr + dr;
    let c = tc + dc;
    while (inBounds(r, c)) {
      const p = board[r][c];
      if (p) {
        if (p[0] === byColor && (p[1] === "R" || p[1] === "Q")) return true;
        break;
      }
      r += dr;
      c += dc;
    }
  }
  for (const [dr, dc] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) {
    let r = tr + dr;
    let c = tc + dc;
    while (inBounds(r, c)) {
      const p = board[r][c];
      if (p) {
        if (p[0] === byColor && (p[1] === "B" || p[1] === "Q")) return true;
        break;
      }
      r += dr;
      c += dc;
    }
  }
  return false;
}

function isKingInCheck(board, color) {
  const opp = color === "w" ? "b" : "w";
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      if (board[r][c] === `${color}K`) {
        return isSquareAttacked(board, r, c, opp);
      }
    }
  }
  return false;
}

function applyChessMove(board, mv, castling) {
  const next = cloneBoard(board);
  const piece = next[mv.fr][mv.fc];
  const captured = next[mv.tr][mv.tc];
  next[mv.fr][mv.fc] = null;
  let promoted = false;
  let finalPiece = piece;
  if (piece[1] === "P" && (mv.tr === 0 || mv.tr === 7)) {
    finalPiece = `${piece[0]}Q`;
    promoted = true;
  }
  next[mv.tr][mv.tc] = finalPiece;

  if (mv.castle === "K") {
    next[mv.tr][5] = next[mv.tr][7];
    next[mv.tr][7] = null;
  } else if (mv.castle === "Q") {
    next[mv.tr][3] = next[mv.tr][0];
    next[mv.tr][0] = null;
  }

  const nextCastle = { ...castling };
  if (piece === "wK") { nextCastle.wK = false; nextCastle.wQ = false; }
  if (piece === "bK") { nextCastle.bK = false; nextCastle.bQ = false; }
  if (mv.fr === 7 && mv.fc === 7) nextCastle.wK = false;
  if (mv.fr === 7 && mv.fc === 0) nextCastle.wQ = false;
  if (mv.fr === 0 && mv.fc === 7) nextCastle.bK = false;
  if (mv.fr === 0 && mv.fc === 0) nextCastle.bQ = false;
  if (mv.tr === 7 && mv.tc === 7) nextCastle.wK = false;
  if (mv.tr === 7 && mv.tc === 0) nextCastle.wQ = false;
  if (mv.tr === 0 && mv.tc === 7) nextCastle.bK = false;
  if (mv.tr === 0 && mv.tc === 0) nextCastle.bQ = false;

  const toSq = `${FILES[mv.tc]}${8 - mv.tr}`;
  let notation = "";
  if (mv.castle === "K") notation = "O-O";
  else if (mv.castle === "Q") notation = "O-O-O";
  else {
    const prefix =
      piece[1] === "P" ? (captured ? FILES[mv.fc] : "") : piece[1];
    notation = `${prefix}${captured ? "x" : ""}${toSq}${promoted ? "=Q" : ""}`;
  }

  return { board: next, captured, castling: nextCastle, notation, movedPiece: finalPiece };
}

function getPseudoMovesForPiece(board, r, c, castling) {
  const piece = board[r][c];
  if (!piece) return [];
  const color = piece[0];
  const type = piece[1];
  const opp = color === "w" ? "b" : "w";
  const moves = [];

  if (type === "P") {
    const dir = color === "w" ? -1 : 1;
    const startRow = color === "w" ? 6 : 1;
    if (inBounds(r + dir, c) && !board[r + dir][c]) {
      moves.push({ fr: r, fc: c, tr: r + dir, tc: c });
      if (r === startRow && !board[r + 2 * dir][c]) {
        moves.push({ fr: r, fc: c, tr: r + 2 * dir, tc: c });
      }
    }
    for (const dc of [-1, 1]) {
      const nr = r + dir;
      const nc = c + dc;
      if (inBounds(nr, nc) && board[nr][nc] && board[nr][nc][0] === opp) {
        moves.push({ fr: r, fc: c, tr: nr, tc: nc });
      }
    }
  } else if (type === "N") {
    for (const [dr, dc] of [
      [-2, -1], [-2, 1], [-1, -2], [-1, 2],
      [1, -2], [1, 2], [2, -1], [2, 1],
    ]) {
      const nr = r + dr;
      const nc = c + dc;
      if (inBounds(nr, nc) && board[nr][nc]?.[0] !== color) {
        moves.push({ fr: r, fc: c, tr: nr, tc: nc });
      }
    }
  } else if (type === "K") {
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (!dr && !dc) continue;
        const nr = r + dr;
        const nc = c + dc;
        if (inBounds(nr, nc) && board[nr][nc]?.[0] !== color) {
          moves.push({ fr: r, fc: c, tr: nr, tc: nc });
        }
      }
    }
    const homeRow = color === "w" ? 7 : 0;
    if (r === homeRow && c === 4 && !isSquareAttacked(board, homeRow, 4, opp)) {
      if (
        castling[`${color}K`] &&
        board[homeRow][7] === `${color}R` &&
        !board[homeRow][5] &&
        !board[homeRow][6] &&
        !isSquareAttacked(board, homeRow, 5, opp) &&
        !isSquareAttacked(board, homeRow, 6, opp)
      ) {
        moves.push({ fr: homeRow, fc: 4, tr: homeRow, tc: 6, castle: "K" });
      }
      if (
        castling[`${color}Q`] &&
        board[homeRow][0] === `${color}R` &&
        !board[homeRow][1] &&
        !board[homeRow][2] &&
        !board[homeRow][3] &&
        !isSquareAttacked(board, homeRow, 3, opp) &&
        !isSquareAttacked(board, homeRow, 2, opp)
      ) {
        moves.push({ fr: homeRow, fc: 4, tr: homeRow, tc: 2, castle: "Q" });
      }
    }
  } else {
    const dirs = [];
    if (type === "R" || type === "Q") dirs.push([-1, 0], [1, 0], [0, -1], [0, 1]);
    if (type === "B" || type === "Q") dirs.push([-1, -1], [-1, 1], [1, -1], [1, 1]);
    for (const [dr, dc] of dirs) {
      let nr = r + dr;
      let nc = c + dc;
      while (inBounds(nr, nc)) {
        const target = board[nr][nc];
        if (!target) {
          moves.push({ fr: r, fc: c, tr: nr, tc: nc });
        } else {
          if (target[0] === opp) moves.push({ fr: r, fc: c, tr: nr, tc: nc });
          break;
        }
        nr += dr;
        nc += dc;
      }
    }
  }
  return moves;
}

function getAllLegalMoves(board, color, castling) {
  const legal = [];
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      if (board[r][c]?.[0] !== color) continue;
      for (const mv of getPseudoMovesForPiece(board, r, c, castling)) {
        const { board: next } = applyChessMove(board, mv, castling);
        if (!isKingInCheck(next, color)) legal.push(mv);
      }
    }
  }
  return legal;
}

function evaluateChessBoard(board) {
  let score = 0;
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (!p) continue;
      const val = PIECE_VALUE[p[1]] || 0;
      const centerBonus =
        (3.5 - Math.abs(3.5 - c)) * 5 + (3.5 - Math.abs(3.5 - r)) * 4;
      const advanceBonus =
        p[1] === "P" ? (p[0] === "b" ? r * 8 : (7 - r) * 8) : 0;
      const total = val + centerBonus + advanceBonus;
      score += p[0] === "b" ? total : -total;
    }
  }
  return score;
}

function pickComputerChessMove(board, castling, aiLevel = "easy") {
  const blackMoves = getAllLegalMoves(board, "b", castling);
  if (!blackMoves.length) return null;

  if (aiLevel === "easy") {
    const captures = blackMoves.filter((m) => board[m.tr][m.tc]);
    if (captures.length && Math.random() < 0.52) {
      return captures[Math.floor(Math.random() * captures.length)];
    }
    return blackMoves[Math.floor(Math.random() * blackMoves.length)];
  }

  let bestMove = blackMoves[0];
  let bestVal = -Infinity;

  for (const mv of blackMoves) {
    const step1 = applyChessMove(board, mv, castling);
    const whiteReplies = getAllLegalMoves(step1.board, "w", step1.castling);
    let score;
    if (!whiteReplies.length) {
      score = isKingInCheck(step1.board, "w") ? 100000 : 0;
    } else {
      let worstForBlack = Infinity;
      for (const reply of whiteReplies) {
        const step2 = applyChessMove(step1.board, reply, step1.castling);
        const ev = evaluateChessBoard(step2.board);
        if (ev < worstForBlack) worstForBlack = ev;
        if (worstForBlack <= bestVal) break;
      }
      score = worstForBlack;
    }
    score += (Math.random() - 0.5) * 14;
    if (score > bestVal) {
      bestVal = score;
      bestMove = mv;
    }
  }
  return bestMove;
}

// Smooth GPU-accelerated gliding piece overlay from (fr, fc) -> (tr, tc)
function SlidingChessPiece({ glide }) {
  const [moved, setMoved] = useState(false);

  useEffect(() => {
    setMoved(false);
    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => setMoved(true));
    });
    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
    };
  }, [glide.id]);

  const x = (moved ? glide.tc : glide.fc) * 100;
  const y = (moved ? glide.tr : glide.fr) * 100;

  return (
    <div
      className="chess-glide-layer"
      style={{ transform: `translate3d(${x}%, ${y}%, 0)` }}
      aria-hidden="true"
    >
      <ChessPieceSvg piece={glide.piece} />
    </div>
  );
}

function ChessGame() {
  const [board, setBoard] = useState(() => createInitialChessBoard());
  const [castling, setCastling] = useState({ wK: true, wQ: true, bK: true, bQ: true });
  const [turn, setTurn] = useState("w");
  const [aiLevel, setAiLevel] = useState("easy");
  const [boardTheme, setBoardTheme] = useState("walnut");
  const [pace, setPace] = useState("relaxed"); // "relaxed" | "normal"
  const [selected, setSelected] = useState(null);
  const [glide, setGlide] = useState(null);
  const [hintText, setHintText] = useState(
    "Click any Ivory White piece at the bottom to see its legal moves.",
  );
  const [lastMove, setLastMove] = useState(null);
  const [captured, setCaptured] = useState({ byWhite: [], byBlack: [] });
  const [moveLog, setMoveLog] = useState([]);
  const [history, setHistory] = useState([]);
  const [thinking, setThinking] = useState(false);
  const glideTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (glideTimerRef.current) window.clearTimeout(glideTimerRef.current);
    };
  }, []);

  const triggerGlide = useCallback((piece, mv) => {
    if (glideTimerRef.current) window.clearTimeout(glideTimerRef.current);
    setGlide({
      id: Date.now() + Math.random(),
      piece,
      fr: mv.fr,
      fc: mv.fc,
      tr: mv.tr,
      tc: mv.tc,
    });
    glideTimerRef.current = window.setTimeout(() => setGlide(null), 360);
  }, []);

  const legalMoves = useMemo(
    () => getAllLegalMoves(board, turn, castling),
    [board, turn, castling],
  );
  const inCheck = useMemo(() => isKingInCheck(board, turn), [board, turn]);
  const gameStatus = useMemo(() => {
    if (legalMoves.length === 0) {
      if (inCheck) {
        return turn === "w"
          ? "Checkmate — Computer Wins"
          : "Checkmate — You Win!";
      }
      return "Stalemate — Draw";
    }
    if (thinking) return "Computer is thinking calmly…";
    if (inCheck) return turn === "w" ? "Check! Protect your King" : "Computer is in Check!";
    return turn === "w" ? "Your Move (White)" : "Computer's Turn (Black)";
  }, [legalMoves.length, inCheck, turn, thinking]);

  const selectedMoves = useMemo(() => {
    if (!selected || turn !== "w") return [];
    return legalMoves.filter((m) => m.fr === selected.r && m.fc === selected.c);
  }, [selected, legalMoves, turn]);

  const materialDiff = useMemo(() => {
    const wPts = captured.byWhite.reduce((s, p) => s + (PIECE_POINTS[p[1]] || 0), 0);
    const bPts = captured.byBlack.reduce((s, p) => s + (PIECE_POINTS[p[1]] || 0), 0);
    return wPts - bPts;
  }, [captured]);

  const resetChess = () => {
    if (glideTimerRef.current) window.clearTimeout(glideTimerRef.current);
    setBoard(createInitialChessBoard());
    setCastling({ wK: true, wQ: true, bK: true, bQ: true });
    setTurn("w");
    setSelected(null);
    setGlide(null);
    setHintText("Click any Ivory White piece at the bottom to see its legal moves.");
    setLastMove(null);
    setCaptured({ byWhite: [], byBlack: [] });
    setMoveLog([]);
    setHistory([]);
    setThinking(false);
  };

  const undoMove = () => {
    if (!history.length || thinking) return;
    if (glideTimerRef.current) window.clearTimeout(glideTimerRef.current);
    const prev = history[history.length - 1];
    setBoard(prev.board);
    setCastling(prev.castling);
    setCaptured(prev.captured);
    setLastMove(prev.lastMove);
    setMoveLog(prev.moveLog);
    setHistory((h) => h.slice(0, -1));
    setTurn("w");
    setSelected(null);
    setGlide(null);
    setHintText("Move undone! Take your time and choose your next move.");
  };

  useEffect(() => {
    if (turn !== "b" || legalMoves.length === 0) return undefined;
    setThinking(true);
    const baseMs = pace === "relaxed" ? 1450 : 950;
    const thinkMs = baseMs + Math.floor(Math.random() * 320);
    const id = window.setTimeout(() => {
      const mv = pickComputerChessMove(board, castling, aiLevel);
      setThinking(false);
      if (!mv) return;
      const res = applyChessMove(board, mv, castling);
      triggerGlide(res.movedPiece, mv);
      setBoard(res.board);
      setCastling(res.castling);
      setLastMove(mv);
      setMoveLog((log) => [...log, res.notation]);
      if (res.captured) {
        setCaptured((c) => ({ ...c, byBlack: [...c.byBlack, res.captured] }));
      }
      setTurn("w");
      setHintText(`Computer played ${res.notation}. Take your time for your move.`);
    }, thinkMs);
    return () => window.clearTimeout(id);
  }, [turn, board, castling, legalMoves.length, aiLevel, pace, triggerGlide]);

  function onSquareClick(r, c) {
    if (turn !== "w" || thinking || legalMoves.length === 0) return;
    const targetMove = selectedMoves.find((m) => m.tr === r && m.tc === c);
    if (targetMove) {
      setHistory((h) => [...h, { board, castling, captured, lastMove, moveLog }]);
      const res = applyChessMove(board, targetMove, castling);
      triggerGlide(res.movedPiece, targetMove);
      setBoard(res.board);
      setCastling(res.castling);
      setLastMove(targetMove);
      setMoveLog((log) => [...log, res.notation]);
      if (res.captured) {
        setCaptured((cap) => ({
          ...cap,
          byWhite: [...cap.byWhite, res.captured],
        }));
      }
      setSelected(null);
      setHintText(`You played ${res.notation}. Computer is thinking…`);
      setTurn("b");
      return;
    }
    const clicked = board[r][c];
    if (clicked?.[0] === "w") {
      const sq = `${FILES[c]}${8 - r}`;
      const pName = PIECE_NAMES[clicked[1]] || "Piece";
      const pieceMoves = legalMoves.filter((m) => m.fr === r && m.fc === c);
      setSelected({ r, c });
      if (pieceMoves.length === 0) {
        setHintText(`White ${pName} (${sq}) is blocked — move a Pawn or Knight first.`);
      } else {
        setHintText(
          `White ${pName} (${sq}) selected — click a green dot (${pieceMoves.length} legal move${pieceMoves.length > 1 ? "s" : ""}).`,
        );
      }
    } else if (clicked?.[0] === "b") {
      setSelected(null);
      setHintText("Obsidian Black pieces belong to Computer — pick a White piece below.");
    } else {
      setSelected(null);
    }
  }

  const movePairs = useMemo(() => {
    const pairs = [];
    for (let i = 0; i < moveLog.length; i += 2) {
      pairs.push({
        num: Math.floor(i / 2) + 1,
        w: moveLog[i],
        b: moveLog[i + 1] || "",
      });
    }
    return pairs;
  }, [moveLog]);

  return (
    <div className="arcade-game-layout">
      <div className={`chess-board-frame theme-${boardTheme}`}>
        <div
          className={`chess-board-real theme-${boardTheme}`}
          role="grid"
          aria-label="Real Tournament Chessboard"
        >
          {board.map((row, r) =>
            row.map((piece, c) => {
              const isLight = (r + c) % 2 === 0;
              const isSel = selected?.r === r && selected?.c === c;
              const isTarget = selectedMoves.some((m) => m.tr === r && m.tc === c);
              const isLast =
                lastMove &&
                ((lastMove.fr === r && lastMove.fc === c) ||
                  (lastMove.tr === r && lastMove.tc === c));
              const isCheckKing = inCheck && piece === `${turn}K`;
              const hideDuringGlide =
                glide && glide.tr === r && glide.tc === c;
              const cls = [
                "chess-real-sq",
                isLight ? "is-wood-light" : "is-wood-dark",
                isSel ? "is-selected" : "",
                isLast ? "is-last" : "",
                isCheckKing ? "is-check" : "",
              ]
                .filter(Boolean)
                .join(" ");
              return (
                <button
                  key={`${r}-${c}`}
                  type="button"
                  className={cls}
                  onClick={() => onSquareClick(r, c)}
                  aria-label={`${FILES[c]}${8 - r}`}
                >
                  {c === 0 && (
                    <span className="chess-coord-rank" aria-hidden="true">
                      {8 - r}
                    </span>
                  )}
                  {r === 7 && (
                    <span className="chess-coord-file" aria-hidden="true">
                      {FILES[c]}
                    </span>
                  )}
                  {isTarget && !piece && <span className="chess-real-dot" />}
                  {isTarget && piece && <span className="chess-real-cap" />}
                  {piece && !hideDuringGlide && <ChessPieceSvg piece={piece} />}
                </button>
              );
            }),
          )}
          {glide && <SlidingChessPiece glide={glide} />}
        </div>
      </div>

      <div className="arcade-side-panel">
        <div className="arcade-turn-banner">
          <span>
            {turn === "w" ? <User size={15} /> : <Cpu size={15} />}
            <strong>{gameStatus}</strong>
          </span>
          <small>{hintText}</small>
        </div>

        <div className="arcade-control-group">
          <small>BOARD STYLE</small>
          <div className="settings-pill-row">
            {CHESS_THEMES.map((t) => (
              <button
                key={t.id}
                type="button"
                className={
                  boardTheme === t.id
                    ? "settings-pill-btn is-selected arcade-sm-pill"
                    : "settings-pill-btn arcade-sm-pill"
                }
                onClick={() => setBoardTheme(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="arcade-control-group">
          <small>
            AI LEVEL &amp; PACE · White {materialDiff > 0 ? `(+${materialDiff})` : ""}{" "}
            / Black {materialDiff < 0 ? `(+${Math.abs(materialDiff)})` : ""}
          </small>
          <div className="settings-pill-row">
            {[
              ["easy", "Beginner"],
              ["normal", "Smart AI"],
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={
                  aiLevel === id
                    ? "settings-pill-btn is-selected arcade-sm-pill"
                    : "settings-pill-btn arcade-sm-pill"
                }
                onClick={() => setAiLevel(id)}
              >
                {label}
              </button>
            ))}
            <button
              type="button"
              className="settings-pill-btn arcade-sm-pill"
              onClick={() => setPace((p) => (p === "relaxed" ? "normal" : "relaxed"))}
              title="Toggle Computer thinking pace"
            >
              {pace === "relaxed" ? "Pace: Relaxed" : "Pace: Calm"}
            </button>
          </div>
        </div>

        <div className="chess-captured-card">
          <small>CAPTURED BY YOU</small>
          <div className="chess-captured-row">
            {captured.byWhite.length
              ? captured.byWhite.map((p, i) => (
                  <ChessPieceSvg key={i} piece={p} className="is-mini-cap" />
                ))
              : "—"}
          </div>
          <small style={{ marginTop: 4 }}>CAPTURED BY COMPUTER</small>
          <div className="chess-captured-row">
            {captured.byBlack.length
              ? captured.byBlack.map((p, i) => (
                  <ChessPieceSvg key={i} piece={p} className="is-mini-cap" />
                ))
              : "—"}
          </div>
        </div>

        <div className="chess-moves-card">
          <small>MOVE HISTORY</small>
          <div className="chess-moves-list">
            {movePairs.length ? (
              movePairs.slice(-8).map((pair) => (
                <div key={pair.num} className="chess-move-row">
                  <span>{pair.num}.</span>
                  <strong>{pair.w}</strong>
                  <strong>{pair.b}</strong>
                </div>
              ))
            ) : (
              <span className="muted">Opening: try e2 → e4 or g1 → f3.</span>
            )}
          </div>
        </div>

        <div className="arcade-btn-row">
          <button
            type="button"
            className="secondary"
            disabled={!history.length || thinking}
            onClick={undoMove}
          >
            <Undo2 size={14} /> Undo
          </button>
          <button type="button" className="primary" onClick={resetChess}>
            <RotateCcw size={14} /> New Match
          </button>
        </div>
      </div>
    </div>
  );
}

function shuffleArr(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function formatClockSec(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

/* ==========================================================================
   4. MENTAL MATH SPRINT (Fast Calculation & Focus Trainer)
   ========================================================================== */
const MATH_BEST_KEY = "edupath_math_best_v1";

function createMathQuestion(mode) {
  let opPool = ["+", "-", "×"];
  if (mode === "addsub") opPool = ["+", "-"];
  else if (mode === "mul") opPool = ["×", "÷"];
  else opPool = ["+", "-", "×", "÷"];

  const op = opPool[Math.floor(Math.random() * opPool.length)];
  let a, b, answer, expr;

  if (op === "+") {
    a = 12 + Math.floor(Math.random() * 68);
    b = 8 + Math.floor(Math.random() * 54);
    answer = a + b;
    expr = `${a} + ${b}`;
  } else if (op === "-") {
    a = 30 + Math.floor(Math.random() * 75);
    b = 9 + Math.floor(Math.random() * (a - 10));
    answer = a - b;
    expr = `${a} − ${b}`;
  } else if (op === "×") {
    a = 4 + Math.floor(Math.random() * 14);
    b = 3 + Math.floor(Math.random() * 11);
    answer = a * b;
    expr = `${a} × ${b}`;
  } else {
    b = 3 + Math.floor(Math.random() * 10);
    answer = 3 + Math.floor(Math.random() * 14);
    a = b * answer;
    expr = `${a} ÷ ${b}`;
  }

  const opts = new Set([answer]);
  while (opts.size < 4) {
    const delta = (Math.floor(Math.random() * 9) + 1) * (Math.random() < 0.5 ? 1 : -1);
    const cand = answer + delta;
    if (cand > 0 && cand !== answer) opts.add(cand);
  }
  return { expr, answer, options: shuffleArr([...opts]) };
}

function MathSprintGame() {
  const [opMode, setOpMode] = useState("mixed"); // addsub | mul | mixed
  const [duration, setDuration] = useState(60); // 30 | 60 | 0 (Zen)
  const [active, setActive] = useState(false);
  const [finished, setFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [question, setQuestion] = useState(() => createMathQuestion("mixed"));
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [attempted, setAttempted] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [best, setBest] = useState(
    () => Number(accountStorage.getItem(MATH_BEST_KEY)) || 0,
  );

  useEffect(() => {
    if (!active || duration === 0) return undefined;
    const id = window.setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          setActive(false);
          setFinished(true);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [active, duration]);

  const startSession = (nextOp = opMode, nextDur = duration) => {
    setOpMode(nextOp);
    setDuration(nextDur);
    setTimeLeft(nextDur);
    setScore(0);
    setStreak(0);
    setAttempted(0);
    setCorrect(0);
    setFinished(false);
    setFeedback("");
    setQuestion(createMathQuestion(nextOp));
    setActive(true);
  };

  const answerPick = useCallback(
    (val) => {
      if (!active || finished) return;
      setAttempted((a) => a + 1);
      if (val === question.answer) {
        const nextStreak = streak + 1;
        const mult = nextStreak >= 6 ? 3 : nextStreak >= 3 ? 2 : 1;
        const gained = 10 * mult;
        setStreak(nextStreak);
        setCorrect((c) => c + 1);
        setFeedback(`+${gained} pts${mult > 1 ? ` (×${mult} streak!)` : ""}`);
        setScore((s) => {
          const updated = s + gained;
          setBest((b) => {
            if (updated > b) {
              accountStorage.setItem(MATH_BEST_KEY, String(updated));
              return updated;
            }
            return b;
          });
          return updated;
        });
      } else {
        setStreak(0);
        setFeedback(`Answer was ${question.answer}`);
      }
      setQuestion(createMathQuestion(opMode));
    },
    [active, finished, question, streak, opMode],
  );

  useEffect(() => {
    if (!active || finished) return undefined;
    function onKey(e) {
      const tag = e.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (["1", "2", "3", "4"].includes(e.key)) {
        e.preventDefault();
        const idx = Number(e.key) - 1;
        if (question.options[idx] !== undefined) answerPick(question.options[idx]);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, finished, question, answerPick]);

  const acc = attempted ? Math.round((correct / attempted) * 100) : 100;

  return (
    <div className="arcade-game-layout">
      <div className="math-stage">
        {!active && !finished ? (
          <div className="math-start-card">
            <Calculator size={32} style={{ color: "var(--lime)" }} />
            <h3>Mental Math Sprint</h3>
            <p>
              Sharpen focus and mental calculation speed with streak multipliers.
            </p>
            <button
              type="button"
              className="primary"
              onClick={() => startSession()}
            >
              <Play size={15} /> Start Math Sprint
            </button>
          </div>
        ) : finished ? (
          <div className="math-start-card">
            <Trophy size={32} style={{ color: "var(--lime)" }} />
            <h3>Time Up! Score: {score}</h3>
            <p>
              {correct} / {attempted} correct ({acc}% accuracy) · Best: {best}
            </p>
            <button
              type="button"
              className="primary"
              onClick={() => startSession()}
            >
              <RotateCcw size={15} /> Play Again
            </button>
          </div>
        ) : (
          <div className="math-play-card">
            <div className="math-top-meta">
              <span className="settings-mini-chip">
                <Timer size={12} />{" "}
                {duration === 0 ? "Zen Endless" : `${timeLeft}s left`}
              </span>
              <span className="settings-mini-chip">
                Streak: {streak} {streak >= 3 ? "🔥" : ""}
              </span>
            </div>

            {duration > 0 && (
              <div className="focus-timer-bar" aria-hidden="true">
                <span style={{ width: `${(timeLeft / duration) * 100}%` }} />
              </div>
            )}

            <div className="math-expr">{question.expr} = ?</div>

            <div className="math-options-grid">
              {question.options.map((opt, idx) => (
                <button
                  key={`${opt}-${idx}`}
                  type="button"
                  className="math-opt-btn"
                  onClick={() => answerPick(opt)}
                >
                  <span className="math-opt-key">{idx + 1}</span>
                  <strong>{opt}</strong>
                </button>
              ))}
            </div>

            <small className="math-feedback">{feedback || "Press 1–4 or tap an answer"}</small>
          </div>
        )}
      </div>

      <div className="arcade-side-panel">
        <div className="arcade-stat-grid cols-3">
          <div className="arcade-stat-box">
            <small>SCORE</small>
            <strong>{score}</strong>
          </div>
          <div className="arcade-stat-box">
            <small>ACC</small>
            <strong>{acc}%</strong>
          </div>
          <div className="arcade-stat-box">
            <small>BEST</small>
            <strong>{best}</strong>
          </div>
        </div>

        <div className="arcade-control-group">
          <small>OPERATIONS</small>
          <div className="settings-pill-row">
            {[
              ["addsub", "+ / −"],
              ["mul", "× / ÷"],
              ["mixed", "Mixed Pro"],
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={
                  opMode === id
                    ? "settings-pill-btn is-selected arcade-sm-pill"
                    : "settings-pill-btn arcade-sm-pill"
                }
                onClick={() => startSession(id, duration)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="arcade-control-group">
          <small>TIMER MODE</small>
          <div className="settings-pill-row">
            {[
              [30, "30s"],
              [60, "60s"],
              [0, "Zen Endless"],
            ].map(([sec, label]) => (
              <button
                key={sec}
                type="button"
                className={
                  duration === sec
                    ? "settings-pill-btn is-selected arcade-sm-pill"
                    : "settings-pill-btn arcade-sm-pill"
                }
                onClick={() => startSession(opMode, sec)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          className="secondary"
          onClick={() => startSession()}
        >
          <RotateCcw size={14} /> Restart Sprint
        </button>
      </div>
    </div>
  );
}

/* ==========================================================================
   5. TIC-TAC-TOE (Smooth SVG Stroke Marks · Balanced Win/Lose AI)
   ========================================================================== */
const TTT_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

function checkTttWinner(cells) {
  for (const line of TTT_LINES) {
    const [a, b, c] = line;
    if (cells[a] && cells[a] === cells[b] && cells[a] === cells[c]) {
      return { winner: cells[a], line };
    }
  }
  if (cells.every(Boolean)) return { winner: "draw", line: [] };
  return null;
}

function tttMinimax(cells, isCpu) {
  const res = checkTttWinner(cells);
  if (res) {
    if (res.winner === "O") return 10;
    if (res.winner === "X") return -10;
    return 0;
  }
  if (isCpu) {
    let best = -Infinity;
    for (let i = 0; i < 9; i++) {
      if (!cells[i]) {
        cells[i] = "O";
        best = Math.max(best, tttMinimax(cells, false));
        cells[i] = null;
      }
    }
    return best;
  }
  let best = Infinity;
  for (let i = 0; i < 9; i++) {
    if (!cells[i]) {
      cells[i] = "X";
      best = Math.min(best, tttMinimax(cells, true));
      cells[i] = null;
    }
  }
  return best;
}

function findImmediateLine(cells, mark) {
  for (const [a, b, c] of TTT_LINES) {
    const vals = [cells[a], cells[b], cells[c]];
    if (vals.filter((v) => v === mark).length === 2 && vals.includes(null)) {
      if (cells[a] === null) return a;
      if (cells[b] === null) return b;
      return c;
    }
  }
  return -1;
}

function pickTicTacToeCpuMove(cells, difficulty) {
  const empty = cells.map((v, i) => (v ? -1 : i)).filter((i) => i !== -1);
  if (!empty.length) return -1;

  const winMove = findImmediateLine(cells, "O");
  const blockMove = findImmediateLine(cells, "X");

  if (difficulty === "easy") {
    if (winMove !== -1 && Math.random() < 0.65) return winMove;
    if (blockMove !== -1 && Math.random() < 0.35) return blockMove;
    return empty[Math.floor(Math.random() * empty.length)];
  }
  if (difficulty === "medium") {
    if (winMove !== -1) return winMove;
    if (blockMove !== -1 && Math.random() < 0.78) return blockMove;
    if (cells[4] === null && Math.random() < 0.55) return 4;
    const corners = [0, 2, 6, 8].filter((i) => cells[i] === null);
    if (corners.length && Math.random() < 0.6) {
      return corners[Math.floor(Math.random() * corners.length)];
    }
    return empty[Math.floor(Math.random() * empty.length)];
  }
  if (winMove !== -1) return winMove;
  if (blockMove !== -1 && Math.random() < 0.88) return blockMove;
  if (Math.random() < 0.24) {
    return empty[Math.floor(Math.random() * empty.length)];
  }
  let best = -Infinity;
  let pick = empty[0];
  for (const i of empty) {
    cells[i] = "O";
    const val = tttMinimax(cells, false);
    cells[i] = null;
    if (val > best) {
      best = val;
      pick = i;
    }
  }
  return pick;
}

function TttMarkSvg({ mark }) {
  if (mark === "X") {
    return (
      <svg viewBox="0 0 60 60" className="ttt-svg is-x" aria-hidden="true">
        <line x1="15" y1="15" x2="45" y2="45" className="ttt-stroke" />
        <line x1="45" y1="15" x2="15" y2="45" className="ttt-stroke is-delay" />
      </svg>
    );
  }
  if (mark === "O") {
    return (
      <svg viewBox="0 0 60 60" className="ttt-svg is-o" aria-hidden="true">
        <circle cx="30" cy="30" r="17" className="ttt-circle-stroke" />
      </svg>
    );
  }
  return null;
}

function TicTacToeGame() {
  const [cells, setCells] = useState(Array(9).fill(null));
  const [difficulty, setDifficulty] = useState("medium");
  const [cpuThinking, setCpuThinking] = useState(false);
  const [scores, setScores] = useState({ you: 0, draw: 0, cpu: 0 });
  const timerRef = useRef(null);
  const result = checkTttWinner(cells);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const resetRound = (nextDiff) => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setCpuThinking(false);
    setCells(Array(9).fill(null));
    if (nextDiff) setDifficulty(nextDiff);
  };

  const playCell = (idx) => {
    if (cells[idx] || result || cpuThinking) return;
    const afterUserCells = [...cells];
    afterUserCells[idx] = "X";
    setCells(afterUserCells);

    const afterUser = checkTttWinner(afterUserCells);
    if (afterUser) {
      setScores((s) => ({
        ...s,
        you: s.you + (afterUser.winner === "X" ? 1 : 0),
        draw: s.draw + (afterUser.winner === "draw" ? 1 : 0),
      }));
      return;
    }

    setCpuThinking(true);
    timerRef.current = window.setTimeout(() => {
      const next = [...afterUserCells];
      const pick = pickTicTacToeCpuMove(next, difficulty);
      if (pick !== -1) next[pick] = "O";
      setCells(next);
      setCpuThinking(false);
      const afterCpu = checkTttWinner(next);
      if (afterCpu) {
        setScores((s) => ({
          ...s,
          cpu: s.cpu + (afterCpu.winner === "O" ? 1 : 0),
          draw: s.draw + (afterCpu.winner === "draw" ? 1 : 0),
        }));
      }
    }, 780);
  };

  return (
    <div className="arcade-game-layout">
      <div className="ttt-grid" role="grid" aria-label="Tic-Tac-Toe board">
        {cells.map((val, idx) => {
          const isWin = result?.line.includes(idx);
          return (
            <button
              key={idx}
              type="button"
              disabled={cpuThinking && !val}
              className={[
                "ttt-cell",
                val === "X" ? "is-x" : val === "O" ? "is-o" : "",
                isWin ? "is-win" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              onClick={() => playCell(idx)}
              aria-label={`Cell ${idx + 1}`}
            >
              <TttMarkSvg mark={val} />
            </button>
          );
        })}
      </div>

      <div className="arcade-side-panel">
        <div className="arcade-turn-banner">
          <span>
            {cpuThinking ? <Cpu size={15} /> : <User size={15} />}
            <strong>
              {result
                ? result.winner === "X"
                  ? "You Win!"
                  : result.winner === "O"
                    ? "Computer Wins!"
                    : "It's a Draw!"
                : cpuThinking
                  ? "Computer is thinking…"
                  : "Your Move (X)"}
            </strong>
          </span>
          <small>Smooth tactical match — set up a fork to beat Computer!</small>
        </div>

        <div className="arcade-stat-grid cols-3">
          <div className="arcade-stat-box">
            <small>YOU</small>
            <strong>{scores.you}</strong>
          </div>
          <div className="arcade-stat-box">
            <small>DRAW</small>
            <strong>{scores.draw}</strong>
          </div>
          <div className="arcade-stat-box">
            <small>CPU</small>
            <strong>{scores.cpu}</strong>
          </div>
        </div>

        <div className="arcade-control-group">
          <small>DIFFICULTY</small>
          <div className="settings-pill-row">
            {[
              ["easy", "Easy"],
              ["medium", "Medium"],
              ["hard", "Hard"],
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={
                  difficulty === id
                    ? "settings-pill-btn is-selected arcade-sm-pill"
                    : "settings-pill-btn arcade-sm-pill"
                }
                onClick={() => resetRound(id)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          className="primary"
          onClick={() => resetRound()}
        >
          <RotateCcw size={14} /> Next Round
        </button>
      </div>
    </div>
  );
}

/* ==========================================================================
   6. 3D MEMORY FLIP (Customizable 12 / 16 / 20 Cards · True 3D Flip)
   ========================================================================== */
const ALL_MEMORY_SYMBOLS = [
  "Py", "JS", "SQL", "AI", "UI", "Git", "API", "CSS", "DSA", "Cloud",
];
const MEMORY_BEST_KEY = "edupath_memory_best_v2";

function createMemoryDeck(pairCount) {
  const chosen = ALL_MEMORY_SYMBOLS.slice(0, pairCount);
  const doubled = shuffleArr([...chosen, ...chosen]);
  return doubled.map((label, id) => ({ id, label, matched: false }));
}

function MemoryGame() {
  const [pairCount, setPairCount] = useState(8); // 6 (12), 8 (16), 10 (20)
  const [deck, setDeck] = useState(() => createMemoryDeck(8));
  const [flipped, setFlipped] = useState([]);
  const [moves, setMoves] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [started, setStarted] = useState(false);
  const [locked, setLocked] = useState(false);
  const [bestMoves, setBestMoves] = useState(
    () => Number(accountStorage.getItem(MEMORY_BEST_KEY)) || 0,
  );

  const matchedPairs = deck.filter((c) => c.matched).length / 2;
  const completed = matchedPairs === pairCount;

  useEffect(() => {
    if (!started || completed) return undefined;
    const id = window.setInterval(() => setElapsed((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [started, completed]);

  const reset = (nextPairs = pairCount) => {
    setPairCount(nextPairs);
    setDeck(createMemoryDeck(nextPairs));
    setFlipped([]);
    setMoves(0);
    setElapsed(0);
    setStarted(false);
    setLocked(false);
  };

  const flipCard = (idx) => {
    if (locked || deck[idx].matched || flipped.includes(idx)) return;
    if (!started) setStarted(true);
    const nextFlipped = [...flipped, idx];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      const [a, b] = nextFlipped;
      const nextMoves = moves + 1;
      setMoves(nextMoves);
      if (deck[a].label === deck[b].label) {
        const nextDeck = deck.map((card, i) =>
          i === a || i === b ? { ...card, matched: true } : card,
        );
        setDeck(nextDeck);
        setFlipped([]);
        if (nextDeck.every((c) => c.matched)) {
          if (!bestMoves || nextMoves < bestMoves) {
            setBestMoves(nextMoves);
            accountStorage.setItem(MEMORY_BEST_KEY, String(nextMoves));
          }
        }
      } else {
        setLocked(true);
        window.setTimeout(() => {
          setFlipped([]);
          setLocked(false);
        }, 680);
      }
    }
  };

  const cols = pairCount === 10 ? 5 : 4;

  return (
    <div className="arcade-game-layout">
      <div
        className="memory-3d-grid"
        style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}
        aria-label="3D Memory cards"
      >
        {deck.map((card, idx) => {
          const isOpen = card.matched || flipped.includes(idx);
          return (
            <button
              key={card.id}
              type="button"
              className={[
                "memory-3d-card",
                isOpen ? "is-flipped" : "",
                card.matched ? "is-matched" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              onClick={() => flipCard(idx)}
              aria-label={`Card ${idx + 1}`}
            >
              <span className="memory-3d-inner">
                <span className="memory-3d-front">?</span>
                <span className="memory-3d-back">{card.label}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="arcade-side-panel">
        <div className="arcade-turn-banner">
          <strong>
            {completed
              ? `Cleared in ${moves} Moves!`
              : `Pairs Found: ${matchedPairs} / ${pairCount}`}
          </strong>
          <small>Smooth 3D flip recall — train focus and pattern retention.</small>
        </div>

        <div className="arcade-stat-grid cols-3">
          <div className="arcade-stat-box">
            <small>MOVES</small>
            <strong>{moves}</strong>
          </div>
          <div className="arcade-stat-box">
            <small>TIME</small>
            <strong>{formatClockSec(elapsed)}</strong>
          </div>
          <div className="arcade-stat-box">
            <small>BEST</small>
            <strong>{bestMoves || "—"}</strong>
          </div>
        </div>

        <div className="arcade-control-group">
          <small>DECK SIZE</small>
          <div className="settings-pill-row">
            {[
              [6, "12 Cards"],
              [8, "16 Cards"],
              [10, "20 Cards"],
            ].map(([pairs, label]) => (
              <button
                key={pairs}
                type="button"
                className={
                  pairCount === pairs
                    ? "settings-pill-btn is-selected arcade-sm-pill"
                    : "settings-pill-btn arcade-sm-pill"
                }
                onClick={() => reset(pairs)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <button type="button" className="primary" onClick={() => reset()}>
          <RotateCcw size={14} /> Shuffle Deck
        </button>
      </div>
    </div>
  );
}

/* ==========================================================================
   MAIN EXPORT: BRAIN TRAINING LAPTOP ARCADE
   ========================================================================== */
export default function BreakArcade() {
  const [activeGame, setActiveGame] = useState("chess");
  const current = GAMES.find((g) => g.id === activeGame) || GAMES[0];

  return (
    <div className="page arcade-page">
      <PageTitle label="BRAIN GYM ARCADE" title="Mind & Focus Laptop">
        Sharpen logic, working memory, calculation speed, and strategic thinking
        between study blocks — 4 smooth offline brain games inside your study
        laptop.
      </PageTitle>

      <div className="arcade-laptop">
        <div className="laptop-lid">
          <div className="laptop-bezel-top" aria-hidden="true">
            <span className="laptop-cam-dot" />
            <span className="laptop-led-dot" />
          </div>

          <div className="laptop-screen">
            <div className="laptop-os-bar">
              <div className="laptop-os-title">
                <span className="laptop-os-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <strong>EduPath BrainOS · {current.label}</strong>
                <small>{current.tag}</small>
              </div>
              <span className="laptop-os-pill">
                <Brain size={12} /> 4 Brain Games
              </span>
            </div>

            <div className="laptop-game-switcher" role="tablist" aria-label="Choose a brain game">
              {GAMES.map((g) => {
                const Icon = g.icon;
                const active = activeGame === g.id;
                return (
                  <button
                    key={g.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={
                      active ? "laptop-game-tab is-active" : "laptop-game-tab"
                    }
                    onClick={() => setActiveGame(g.id)}
                  >
                    <Icon size={14} />
                    <span>{g.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="laptop-viewport">
              {activeGame === "chess" && <ChessGame />}
              {activeGame === "math" && <MathSprintGame />}
              {activeGame === "tictactoe" && <TicTacToeGame />}
              {activeGame === "memory" && <MemoryGame />}
            </div>
          </div>
        </div>

        <div className="laptop-base" aria-hidden="true">
          <div className="laptop-hinge" />
          <div className="laptop-deck">
            <div className="laptop-notch" />
          </div>
        </div>
      </div>
    </div>
  );
}
