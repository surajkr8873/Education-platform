import React, { useId } from "react";

// Sculpted 3D-shaded Staunton Tournament Chess Pieces (Pearl Ivory White & Polished Obsidian Black)
export function ChessPieceSvg({ piece, className = "" }) {
  const uid = useId().replace(/:/g, "");
  if (!piece) return null;

  const isWhite = piece[0] === "w";
  const type = piece[1];

  const gradId = `cp-grad-${uid}`;
  const baseGradId = `cp-base-${uid}`;
  const rimId = `cp-rim-${uid}`;

  const stroke = isWhite ? "#2b2118" : "#070709";
  const detailStroke = isWhite ? "rgba(43, 33, 24, 0.72)" : "rgba(255, 255, 255, 0.56)";
  const shineStroke = isWhite ? "rgba(255, 255, 255, 0.9)" : "rgba(255, 255, 255, 0.34)";

  return (
    <svg
      viewBox="0 0 48 48"
      className={`chess-svg-piece ${isWhite ? "is-white" : "is-black"} ${className}`}
      aria-hidden="true"
    >
      <defs>
        {isWhite ? (
          <>
            <linearGradient id={gradId} x1="18%" y1="8%" x2="88%" y2="92%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="48%" stopColor="#f6efe2" />
              <stop offset="82%" stopColor="#dfd1b8" />
              <stop offset="100%" stopColor="#c2b093" />
            </linearGradient>
            <linearGradient id={baseGradId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#e8dcc6" />
              <stop offset="35%" stopColor="#ffffff" />
              <stop offset="75%" stopColor="#ded0b7" />
              <stop offset="100%" stopColor="#b8a586" />
            </linearGradient>
          </>
        ) : (
          <>
            <linearGradient id={gradId} x1="16%" y1="6%" x2="86%" y2="94%">
              <stop offset="0%" stopColor="#5b5b66" />
              <stop offset="34%" stopColor="#2c2c34" />
              <stop offset="76%" stopColor="#141418" />
              <stop offset="100%" stopColor="#070709" />
            </linearGradient>
            <linearGradient id={baseGradId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#23232a" />
              <stop offset="32%" stopColor="#4f4f59" />
              <stop offset="72%" stopColor="#19191f" />
              <stop offset="100%" stopColor="#09090c" />
            </linearGradient>
          </>
        )}
        <radialGradient id={rimId} cx="35%" cy="28%" r="65%">
          <stop offset="0%" stopColor={isWhite ? "#ffffff" : "#71717a"} stopOpacity="0.95" />
          <stop offset="55%" stopColor={isWhite ? "#f3ead9" : "#27272e"} stopOpacity="1" />
          <stop offset="100%" stopColor={isWhite ? "#c4b294" : "#0b0b0e"} stopOpacity="1" />
        </radialGradient>
      </defs>

      {/* Soft grounded pedestal shadow so pieces sit physically on the board */}
      <ellipse cx="24" cy="43.3" rx="14.5" ry="2.6" fill="rgba(0, 0, 0, 0.34)" />

      {/* ==================== PAWN ==================== */}
      {type === "P" && (
        <g stroke={stroke} strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M12.5 41.5h23c0-3.2-1.8-5.2-4.2-6.2-2.2-1-3.3-3.1-3.9-6.6-.4-2.2-.9-3.9-1.7-5.1h-3.4c-.8 1.2-1.3 2.9-1.7 5.1-.6 3.5-1.7 5.6-3.9 6.6-2.4 1-4.2 3-4.2 6.2z"
            fill={`url(#${gradId})`}
          />
          <rect x="11" y="39.8" width="26" height="3.2" rx="1.6" fill={`url(#${baseGradId})`} />
          <ellipse cx="24" cy="23.4" rx="5.8" ry="2.1" fill={`url(#${baseGradId})`} />
          <circle cx="24" cy="15.8" r="5.6" fill={`url(#${rimId})`} />
          <path d="M21 13.4c.8-1 2.2-1.5 3.5-1.2" fill="none" stroke={shineStroke} strokeWidth="1.3" />
          <path d="M16.2 37.6h15.6" fill="none" stroke={detailStroke} strokeWidth="1.15" />
        </g>
      )}

      {/* ==================== ROOK ==================== */}
      {type === "R" && (
        <g stroke={stroke} strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M12 10.5h4.5v3.2h4.2v-3.2h6.6v3.2h4.2v-3.2H36v7.8l-3.2 2.8H15.2L12 18.3v-7.8z"
            fill={`url(#${gradId})`}
          />
          <path
            d="M15.4 21.1h17.2l1.2 13.4H14.2l1.2-13.4z"
            fill={`url(#${gradId})`}
          />
          <path
            d="M12.2 34.5h23.6l1.7 5.3H10.5l1.7-5.3z"
            fill={`url(#${baseGradId})`}
          />
          <rect x="9.5" y="39.5" width="29" height="3.5" rx="1.6" fill={`url(#${baseGradId})`} />
          <path d="M13 18.2h22M15.2 22.8h17.6M14.4 34.5h19.2" fill="none" stroke={detailStroke} strokeWidth="1.15" />
          <path d="M17.5 23.6l-.8 9.2" fill="none" stroke={shineStroke} strokeWidth="1.3" />
        </g>
      )}

      {/* ==================== KNIGHT ==================== */}
      {type === "N" && (
        <g stroke={stroke} strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M15.2 39.5c.4-6.2 4.8-9.2 6.8-12.5-2.6 1.1-5.6 1.4-7.6.2-1.8-1.1-3-3.1-2.6-5.2.3-1.7 2.2-3.4 4.1-5.3 1.7-1.7 3.4-4 4.1-6.5l1.2-2.6c1.4.4 2.7 1.3 3.7 2.5 1.3-.9 2.7-1.5 4.2-1.7.1 1.6-.2 3-.8 4.1 4.4 2.1 7.6 6.8 8.3 13.6.5 4.8.3 9.4-.4 13.4H15.2z"
            fill={`url(#${gradId})`}
          />
          {/* Carved horse cheek, mane curve, eye & nostril */}
          <path
            d="M27.4 13.8c3.6 2.2 6.2 6.5 6.8 12.6.3 3.1.2 6.1-.2 8.8"
            fill="none"
            stroke={detailStroke}
            strokeWidth="1.3"
          />
          <path
            d="M17.4 21.8c2.6-1.2 5.4-2.5 7.4-4.7"
            fill="none"
            stroke={shineStroke}
            strokeWidth="1.25"
          />
          <circle cx="19.6" cy="17.1" r="1.15" fill={isWhite ? "#1f1914" : "#f4f4f5"} stroke="none" />
          <circle cx="14.5" cy="23.4" r="0.85" fill={isWhite ? "#1f1914" : "#d4d4d8"} stroke="none" />
          <path
            d="M11.8 36.6h24.4l1.3 3.2H10.5l1.3-3.2z"
            fill={`url(#${baseGradId})`}
          />
          <rect x="9.8" y="39.5" width="28.4" height="3.5" rx="1.6" fill={`url(#${baseGradId})`} />
        </g>
      )}

      {/* ==================== BISHOP ==================== */}
      {type === "B" && (
        <g stroke={stroke} strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="24" cy="8.2" r="2.7" fill={`url(#${rimId})`} />
          <path
            d="M24 11c-5.4 3.4-8.4 8.7-7.2 14.3.7 3.1 2.4 5 2.4 7.5 0 .7-.2 1.3-.5 1.8h10.6c-.3-.5-.5-1.1-.5-1.8 0-2.5 1.7-4.4 2.4-7.5C32.4 19.7 29.4 14.4 24 11z"
            fill={`url(#${gradId})`}
          />
          {/* Classic bishop mitre diagonal slash + cross */}
          <path
            d="M26.8 14.5l-4.2 5.4"
            fill="none"
            stroke={detailStroke}
            strokeWidth="1.5"
          />
          <path
            d="M24 18.8v4.6M21.8 21.1h4.4"
            fill="none"
            stroke={detailStroke}
            strokeWidth="1.3"
          />
          <path d="M18.6 28.4h10.8" fill="none" stroke={detailStroke} strokeWidth="1.2" />
          <ellipse cx="24" cy="32.4" rx="6.8" ry="2.1" fill={`url(#${baseGradId})`} />
          <path
            d="M12.2 35.4c3.6-1.4 8-1.8 11.8-1.8s8.2.4 11.8 1.8l1.6 4.2H10.6l1.6-4.2z"
            fill={`url(#${baseGradId})`}
          />
          <rect x="9.6" y="39.5" width="28.8" height="3.5" rx="1.6" fill={`url(#${baseGradId})`} />
          <path d="M19.8 16.5c-.9 1.8-1.2 4.1-.7 6.3" fill="none" stroke={shineStroke} strokeWidth="1.25" />
        </g>
      )}

      {/* ==================== QUEEN ==================== */}
      {type === "Q" && (
        <g stroke={stroke} strokeWidth="1.32" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="8.2" cy="14.2" r="2.2" fill={`url(#${rimId})`} />
          <circle cx="15.4" cy="10.4" r="2.2" fill={`url(#${rimId})`} />
          <circle cx="24" cy="8.8" r="2.4" fill={`url(#${rimId})`} />
          <circle cx="32.6" cy="10.4" r="2.2" fill={`url(#${rimId})`} />
          <circle cx="39.8" cy="14.2" r="2.2" fill={`url(#${rimId})`} />
          <path
            d="M11.6 30.2L8.8 16.4l6.8 9.2 0-12.8 5.4 12.1 3-13.5 3 13.5 5.4-12.1 0 12.8 6.8-9.2-2.8 13.8c-8.2-1.6-16.6-1.6-24.8 0z"
            fill={`url(#${gradId})`}
          />
          <path
            d="M11.6 30.2c8.2-1.5 16.6-1.5 24.8 0l1.2 5.4c-9-1.5-18.2-1.5-27.2 0l1.2-5.4z"
            fill={`url(#${baseGradId})`}
          />
          <path
            d="M10.4 35.6c9-1.5 18.2-1.5 27.2 0l.8 4H9.6l.8-4z"
            fill={`url(#${gradId})`}
          />
          <rect x="9" y="39.5" width="30" height="3.5" rx="1.6" fill={`url(#${baseGradId})`} />
          <path
            d="M12.6 32.8c7.4-1.2 15.4-1.2 22.8 0M11.6 36.8c8.2-1.1 16.6-1.1 24.8 0"
            fill="none"
            stroke={detailStroke}
            strokeWidth="1.2"
          />
          <path d="M16.5 20.5l1.2 7.2" fill="none" stroke={shineStroke} strokeWidth="1.2" />
        </g>
      )}

      {/* ==================== KING ==================== */}
      {type === "K" && (
        <g stroke={stroke} strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
          {/* Imperial cross finial */}
          <path d="M24 5.2v6.6M20.8 8.2h6.4" fill="none" stroke={isWhite ? "#2b2118" : "#e4e4e7"} strokeWidth="2.1" />
          {/* Center crown lobe */}
          <path
            d="M24 27.2s4.6-7.4 3.2-11.2c-.6-1.7-2-2.7-3.2-2.7s-2.6 1-3.2 2.7c-1.4 3.8 3.2 11.2 3.2 11.2z"
            fill={`url(#${rimId})`}
          />
          {/* Sculpted royal crown arches */}
          <path
            d="M12.4 35.2c-.5-2.6-2.8-6.4-2.8-10.2 0-4.6 3.5-7.8 7.8-7.8 3.4 0 5.6 2.1 6.6 5.2 1-3.1 3.2-5.2 6.6-5.2 4.3 0 7.8 3.2 7.8 7.8 0 3.8-2.3 7.6-2.8 10.2-7.8-2.2-15.4-2.2-23.2 0z"
            fill={`url(#${gradId})`}
          />
          <path
            d="M12.4 35.2c7.8-2 15.4-2 23.2 0l1.8 4.4H10.6l1.8-4.4z"
            fill={`url(#${baseGradId})`}
          />
          <rect x="9" y="39.5" width="30" height="3.5" rx="1.6" fill={`url(#${baseGradId})`} />
          <path
            d="M13 31.8c7.2-1.8 14.8-1.8 22 0M12.2 35.6c7.8-1.7 15.8-1.7 23.6 0"
            fill="none"
            stroke={detailStroke}
            strokeWidth="1.25"
          />
          <path d="M13.2 21.5c-1 2.2-.8 5 .3 7.2" fill="none" stroke={shineStroke} strokeWidth="1.25" />
        </g>
      )}
    </svg>
  );
}
