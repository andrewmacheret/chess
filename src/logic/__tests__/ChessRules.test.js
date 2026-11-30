import ChessState from "../ChessState";
import { getGameStatus, getLegalMoves, performMove } from "../ChessRules";
import ChessMove from "../ChessMove";

const boardSize = { height: 8, width: 8 };

test("getGameStatus for initial game state", () => {
  const status = getGameStatus(ChessState.starting());
  expect(status).toStrictEqual({
    gameOver: false,
    legalMoves: [
      new ChessMove({
        boardSize,
        columnUnique: true,
        piece: "P",
        player: "w",
        rowUnique: true,
        source: { columnNumber: 0, rowNumber: 6 },
        target: { columnNumber: 0, rowNumber: 5 },
      }),
      new ChessMove({
        boardSize,
        columnUnique: true,
        piece: "P",
        player: "w",
        rowUnique: true,
        source: { columnNumber: 0, rowNumber: 6 },
        target: { columnNumber: 0, rowNumber: 4 },
      }),
      new ChessMove({
        boardSize,
        columnUnique: true,
        piece: "P",
        player: "w",
        rowUnique: true,
        source: { columnNumber: 1, rowNumber: 6 },
        target: { columnNumber: 1, rowNumber: 5 },
      }),
      new ChessMove({
        boardSize,
        columnUnique: true,
        piece: "P",
        player: "w",
        rowUnique: true,
        source: { columnNumber: 1, rowNumber: 6 },
        target: { columnNumber: 1, rowNumber: 4 },
      }),
      new ChessMove({
        boardSize,
        columnUnique: true,
        piece: "P",
        player: "w",
        rowUnique: true,
        source: { columnNumber: 2, rowNumber: 6 },
        target: { columnNumber: 2, rowNumber: 5 },
      }),
      new ChessMove({
        boardSize,
        columnUnique: true,
        piece: "P",
        player: "w",
        rowUnique: true,
        source: { columnNumber: 2, rowNumber: 6 },
        target: { columnNumber: 2, rowNumber: 4 },
      }),
      new ChessMove({
        boardSize,
        columnUnique: true,
        piece: "P",
        player: "w",
        rowUnique: true,
        source: { columnNumber: 3, rowNumber: 6 },
        target: { columnNumber: 3, rowNumber: 5 },
      }),
      new ChessMove({
        boardSize,
        columnUnique: true,
        piece: "P",
        player: "w",
        rowUnique: true,
        source: { columnNumber: 3, rowNumber: 6 },
        target: { columnNumber: 3, rowNumber: 4 },
      }),
      new ChessMove({
        boardSize,
        columnUnique: true,
        piece: "P",
        player: "w",
        rowUnique: true,
        source: { columnNumber: 4, rowNumber: 6 },
        target: { columnNumber: 4, rowNumber: 5 },
      }),
      new ChessMove({
        boardSize,
        columnUnique: true,
        piece: "P",
        player: "w",
        rowUnique: true,
        source: { columnNumber: 4, rowNumber: 6 },
        target: { columnNumber: 4, rowNumber: 4 },
      }),
      new ChessMove({
        boardSize,
        columnUnique: true,
        piece: "P",
        player: "w",
        rowUnique: true,
        source: { columnNumber: 5, rowNumber: 6 },
        target: { columnNumber: 5, rowNumber: 5 },
      }),
      new ChessMove({
        boardSize,
        columnUnique: true,
        piece: "P",
        player: "w",
        rowUnique: true,
        source: { columnNumber: 5, rowNumber: 6 },
        target: { columnNumber: 5, rowNumber: 4 },
      }),
      new ChessMove({
        boardSize,
        columnUnique: true,
        piece: "P",
        player: "w",
        rowUnique: true,
        source: { columnNumber: 6, rowNumber: 6 },
        target: { columnNumber: 6, rowNumber: 5 },
      }),
      new ChessMove({
        boardSize,
        columnUnique: true,
        piece: "P",
        player: "w",
        rowUnique: true,
        source: { columnNumber: 6, rowNumber: 6 },
        target: { columnNumber: 6, rowNumber: 4 },
      }),
      new ChessMove({
        boardSize,
        columnUnique: true,
        piece: "P",
        player: "w",
        rowUnique: true,
        source: { columnNumber: 7, rowNumber: 6 },
        target: { columnNumber: 7, rowNumber: 5 },
      }),
      new ChessMove({
        boardSize,
        columnUnique: true,
        piece: "P",
        player: "w",
        rowUnique: true,
        source: { columnNumber: 7, rowNumber: 6 },
        target: { columnNumber: 7, rowNumber: 4 },
      }),
      new ChessMove({
        boardSize,
        columnUnique: true,
        piece: "N",
        player: "w",
        rowUnique: true,
        source: { columnNumber: 1, rowNumber: 7 },
        target: { columnNumber: 0, rowNumber: 5 },
      }),
      new ChessMove({
        boardSize,
        columnUnique: true,
        piece: "N",
        player: "w",
        rowUnique: true,
        source: { columnNumber: 1, rowNumber: 7 },
        target: { columnNumber: 2, rowNumber: 5 },
      }),
      new ChessMove({
        boardSize,
        columnUnique: true,
        piece: "N",
        player: "w",
        rowUnique: true,
        source: { columnNumber: 6, rowNumber: 7 },
        target: { columnNumber: 5, rowNumber: 5 },
      }),
      new ChessMove({
        boardSize,
        columnUnique: true,
        piece: "N",
        player: "w",
        rowUnique: true,
        source: { columnNumber: 6, rowNumber: 7 },
        target: { columnNumber: 7, rowNumber: 5 },
      }),
    ],
    message: "White to move",
    reason: null,
    winner: null,
  });
});

test("getGameStatus for an upcoming checkmate", () => {
  const chessState = ChessState.fromFen(
    "3b1q1q/1N2PRQ1/rR3KBr/B4PP1/2Pk1r1b/1P4N1/2P1PP2/8 w - -"
  );
  // chessState.addMove(
  //   new Move({
  //     boardSize,
  //     columnUnique: true,
  //     piece: "N",
  //     player: "w",
  //     rowUnique: true,
  //     source: { columnNumber: 6, rowNumber: 7 },
  //     target: { columnNumber: 7, rowNumber: 5 },
  //   })
  // );
  expect(getGameStatus(chessState)).toStrictEqual({
    legalMoves: [
      new ChessMove({
        source: { rowNumber: 1, columnNumber: 1 },
        target: { rowNumber: 2, columnNumber: 3 },
        piece: "N",
        boardSize,
        player: "w",
        enPassant: null,
        rowUnique: true,
        columnUnique: true,
        check: false,
      }),
      new ChessMove({
        source: { rowNumber: 1, columnNumber: 1 },
        target: { rowNumber: 3, columnNumber: 2 },
        piece: "N",
        boardSize,
        player: "w",
        enPassant: null,
        rowUnique: true,
        columnUnique: true,
        check: false,
      }),
      new ChessMove({
        source: { rowNumber: 1, columnNumber: 1 },
        target: { rowNumber: 0, columnNumber: 3 },
        piece: "N",
        boardSize,
        player: "w",
        capture: "b",
        enPassant: null,
        rowUnique: true,
        columnUnique: true,
        check: false,
      }),
      new ChessMove({
        source: { rowNumber: 1, columnNumber: 4 },
        target: { rowNumber: 0, columnNumber: 3 },
        piece: "P",
        boardSize,
        player: "w",
        promotion: "R",
        capture: "b",
        enPassant: null,
        rowUnique: false,
        columnUnique: true,
        check: true,
      }),
      new ChessMove({
        source: { rowNumber: 1, columnNumber: 4 },
        target: { rowNumber: 0, columnNumber: 3 },
        piece: "P",
        boardSize,
        player: "w",
        promotion: "N",
        capture: "b",
        enPassant: null,
        rowUnique: false,
        columnUnique: true,
        check: false,
      }),
      new ChessMove({
        source: { rowNumber: 1, columnNumber: 4 },
        target: { rowNumber: 0, columnNumber: 3 },
        piece: "P",
        boardSize,
        player: "w",
        promotion: "B",
        capture: "b",
        enPassant: null,
        rowUnique: false,
        columnUnique: true,
        check: false,
      }),
      new ChessMove({
        source: { rowNumber: 1, columnNumber: 4 },
        target: { rowNumber: 0, columnNumber: 3 },
        piece: "P",
        boardSize,
        player: "w",
        promotion: "Q",
        capture: "b",
        enPassant: null,
        rowUnique: false,
        columnUnique: true,
        check: true,
      }),
      new ChessMove({
        source: { rowNumber: 1, columnNumber: 5 },
        target: { rowNumber: 0, columnNumber: 5 },
        piece: "R",
        boardSize,
        player: "w",
        capture: "q",
        enPassant: null,
        rowUnique: true,
        columnUnique: true,
        check: false,
      }),
      new ChessMove({
        source: { rowNumber: 1, columnNumber: 6 },
        target: { rowNumber: 0, columnNumber: 7 },
        piece: "Q",
        boardSize,
        player: "w",
        capture: "q",
        enPassant: null,
        rowUnique: true,
        columnUnique: true,
        check: false,
      }),
      new ChessMove({
        source: { rowNumber: 2, columnNumber: 1 },
        target: { rowNumber: 2, columnNumber: 2 },
        piece: "R",
        boardSize,
        player: "w",
        enPassant: null,
        rowUnique: true,
        columnUnique: true,
        check: false,
      }),
      new ChessMove({
        source: { rowNumber: 2, columnNumber: 1 },
        target: { rowNumber: 2, columnNumber: 3 },
        piece: "R",
        boardSize,
        player: "w",
        enPassant: null,
        rowUnique: true,
        columnUnique: true,
        check: true,
      }),
      new ChessMove({
        source: { rowNumber: 2, columnNumber: 1 },
        target: { rowNumber: 2, columnNumber: 4 },
        piece: "R",
        boardSize,
        player: "w",
        enPassant: null,
        rowUnique: true,
        columnUnique: true,
        check: false,
      }),
      new ChessMove({
        source: { rowNumber: 2, columnNumber: 1 },
        target: { rowNumber: 2, columnNumber: 0 },
        piece: "R",
        boardSize,
        player: "w",
        capture: "r",
        enPassant: null,
        rowUnique: true,
        columnUnique: true,
        check: false,
      }),
      new ChessMove({
        source: { rowNumber: 2, columnNumber: 5 },
        target: { rowNumber: 2, columnNumber: 4 },
        piece: "K",
        boardSize,
        player: "w",
        enPassant: null,
        rowUnique: true,
        columnUnique: true,
        check: true,
      }),
      new ChessMove({
        source: { rowNumber: 3, columnNumber: 0 },
        target: { rowNumber: 4, columnNumber: 1 },
        piece: "B",
        boardSize,
        player: "w",
        enPassant: null,
        rowUnique: true,
        columnUnique: true,
        check: false,
      }),
      new ChessMove({
        source: { rowNumber: 3, columnNumber: 0 },
        target: { rowNumber: 5, columnNumber: 2 },
        piece: "B",
        boardSize,
        player: "w",
        enPassant: null,
        rowUnique: true,
        columnUnique: true,
        check: true,
      }),
      new ChessMove({
        source: { rowNumber: 3, columnNumber: 0 },
        target: { rowNumber: 6, columnNumber: 3 },
        piece: "B",
        boardSize,
        player: "w",
        enPassant: null,
        rowUnique: true,
        columnUnique: true,
        check: false,
      }),
      new ChessMove({
        source: { rowNumber: 3, columnNumber: 0 },
        target: { rowNumber: 7, columnNumber: 4 },
        piece: "B",
        boardSize,
        player: "w",
        enPassant: null,
        rowUnique: true,
        columnUnique: true,
        check: false,
      }),
      new ChessMove({
        source: { rowNumber: 4, columnNumber: 2 },
        target: { rowNumber: 3, columnNumber: 2 },
        piece: "P",
        boardSize,
        player: "w",
        enPassant: null,
        rowUnique: true,
        columnUnique: true,
        check: false,
      }),
      new ChessMove({
        source: { rowNumber: 5, columnNumber: 1 },
        target: { rowNumber: 4, columnNumber: 1 },
        piece: "P",
        boardSize,
        player: "w",
        enPassant: null,
        rowUnique: true,
        columnUnique: true,
        check: false,
      }),
      new ChessMove({
        source: { rowNumber: 5, columnNumber: 6 },
        target: { rowNumber: 7, columnNumber: 7 },
        piece: "N",
        boardSize,
        player: "w",
        enPassant: null,
        rowUnique: true,
        columnUnique: true,
        check: false,
      }),
      new ChessMove({
        source: { rowNumber: 5, columnNumber: 6 },
        target: { rowNumber: 7, columnNumber: 5 },
        piece: "N",
        boardSize,
        player: "w",
        enPassant: null,
        rowUnique: true,
        columnUnique: true,
        check: false,
      }),
      new ChessMove({
        source: { rowNumber: 5, columnNumber: 6 },
        target: { rowNumber: 4, columnNumber: 4 },
        piece: "N",
        boardSize,
        player: "w",
        enPassant: null,
        rowUnique: true,
        columnUnique: true,
        check: false,
      }),
      new ChessMove({
        source: { rowNumber: 5, columnNumber: 6 },
        target: { rowNumber: 3, columnNumber: 7 },
        piece: "N",
        boardSize,
        player: "w",
        enPassant: null,
        rowUnique: true,
        columnUnique: true,
        check: false,
      }),
      new ChessMove({
        source: { rowNumber: 6, columnNumber: 2 },
        target: { rowNumber: 5, columnNumber: 2 },
        piece: "P",
        boardSize,
        player: "w",
        enPassant: null,
        rowUnique: true,
        columnUnique: true,
        check: true,
        finalMove: true,
      }),
      new ChessMove({
        source: { rowNumber: 6, columnNumber: 4 },
        target: { rowNumber: 5, columnNumber: 4 },
        piece: "P",
        boardSize,
        player: "w",
        enPassant: null,
        rowUnique: true,
        columnUnique: true,
        check: true,
        finalMove: true,
      }),
      new ChessMove({
        source: { rowNumber: 6, columnNumber: 4 },
        target: { rowNumber: 4, columnNumber: 4 },
        piece: "P",
        boardSize,
        player: "w",
        enPassant: null,
        rowUnique: true,
        columnUnique: true,
        check: false,
      }),
      new ChessMove({
        source: { rowNumber: 6, columnNumber: 5 },
        target: { rowNumber: 5, columnNumber: 5 },
        piece: "P",
        boardSize,
        player: "w",
        enPassant: null,
        rowUnique: true,
        columnUnique: true,
        check: false,
      }),
    ],
    gameOver: false,
    reason: null,
    message: "White to move",
    winner: null,
  });
});

test("performMove and getGameStatus for a checkmate", () => {
  const chessState = ChessState.fromFen(
    "3b1q1q/1N2PRQ1/rR3KBr/B4PP1/2Pk1r1b/1P4N1/2P1PP2/8 w - -"
  );
  const finalChessState = performMove(
    chessState,
    new ChessMove({
      source: { rowNumber: 6, columnNumber: 4 },
      target: { rowNumber: 5, columnNumber: 4 },
      piece: "P",
      boardSize,
      player: "w",
      enPassant: null,
      rowUnique: true,
      columnUnique: true,
      check: true,
      finalMove: true,
    })
  );
  expect(getGameStatus(finalChessState)).toStrictEqual({
    gameOver: true,
    legalMoves: [],
    message: "Checkmate - White wins!",
    reason: "checkmate",
    winner: "w",
  });
});

test("getGameStatus doesn't treat a pawn next to its own king as check", () => {
  // the white pawn on g3 is diagonally behind its own king on f4
  const chessState = ChessState.fromFen(
    "4r3/1kpp2b1/1pp3p1/4P2p/P4K1P/2N3P1/1P2RP2/8 b - - 0 40"
  );
  const status = getGameStatus(chessState);
  expect(status.gameOver).toBe(false);
  expect(status.message).toBe("Black to move");
  expect(status.legalMoves).toHaveLength(25);
});

test("pawns can't capture their own pieces", () => {
  const chessState = ChessState.fromFen("4k3/8/8/8/8/2N5/1P6/4K3 w - -");
  const pawnMoves = getGameStatus(chessState).legalMoves.filter(
    (move) => move.piece === "P"
  );
  expect(pawnMoves.map((move) => move.capture ?? null)).toStrictEqual([
    null,
    null,
  ]);
});

// helpers for the tests below, moves are written like "e2e4"
const squareName = ({ rowNumber, columnNumber }) =>
  String.fromCharCode("a".charCodeAt(0) + columnNumber) + (8 - rowNumber);
const rawMoves = (chessState) =>
  getLegalMoves(chessState, { skipFinalizingMoves: true });
const playMoves = (chessState, moves) =>
  moves.reduce((state, name) => {
    const move = rawMoves(state).find(
      ({ source, target }) => squareName(source) + squareName(target) === name
    );
    if (!move) {
      throw Error(`${name} is not legal in ${state.toFen()}`);
    }
    return performMove(state, move);
  }, chessState);
const castles = (fen) =>
  rawMoves(ChessState.fromFen(fen))
    .filter(({ castle }) => castle)
    .map(({ castle }) => castle)
    .sort();

// counts every sequence of legal moves, compared against well known totals
// https://www.chessprogramming.org/Perft_Results
const perft = (chessState, depth) => {
  const moves = rawMoves(chessState);
  if (depth === 1) {
    return moves.length;
  }
  return moves.reduce(
    (total, move) => total + perft(performMove(chessState, move), depth - 1),
    0
  );
};

test.each([
  ["rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1", 3, 8902],
  ["r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1", 2, 2039],
  ["8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1", 4, 43238],
  ["r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq - 0 1", 3, 9467],
  ["rnbq1k1r/pp1Pbppp/2p5/8/2B5/8/PPP1NnPP/RNBQK2R w KQ - 1 8", 3, 62379],
  ["r4rk1/1pp1qppp/p1np1n2/2b1p1B1/2B1P1b1/P1NP1N2/1PP1QPPP/R4RK1 w - - 0 10", 2, 2079],
])("perft %s to depth %i is %i", (fen, depth, expected) => {
  expect(perft(ChessState.fromFen(fen), depth)).toBe(expected);
});

test("can't castle out of check", () => {
  expect(castles("4k3/4r3/8/8/8/8/8/R3K2R w KQ - 0 1")).toStrictEqual([]);
});

test("can't castle with an enemy piece or an empty corner", () => {
  expect(castles("4k3/8/8/8/8/8/8/R3K2n w KQ - 0 1")).toStrictEqual(["Q"]);
  expect(castles("4k3/8/8/8/8/8/8/R3K3 w KQ - 0 1")).toStrictEqual(["Q"]);
});

test("a rook moving from somewhere else doesn't end castling", () => {
  const chessState = playMoves(
    ChessState.fromFen("4k3/8/8/8/1R6/8/8/4K2R w K - 0 1"),
    ["b4b5"]
  );
  expect(chessState.toFenCastles()).toBe("K");
});

test("capturing a rook in its corner ends castling on that side", () => {
  const chessState = playMoves(
    ChessState.fromFen("r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1"),
    ["h1h8"]
  );
  expect(chessState.toFenCastles()).toBe("Qq");
});

test("fifty-move rule needs 100 half moves", () => {
  const fen = (halfMoves) => `4k3/8/8/8/8/8/8/R3K3 w - - ${halfMoves} 80`;
  expect(getGameStatus(ChessState.fromFen(fen(99))).gameOver).toBe(false);
  expect(getGameStatus(ChessState.fromFen(fen(100)))).toStrictEqual({
    legalMoves: [],
    gameOver: true,
    reason: "fifty-move rule",
    message: "Draw - 50 moves without a pawn move or a capture",
    winner: null,
  });
});

test("threefold repetition", () => {
  const knightDance = ["g1f3", "g8f6", "f3g1", "f6g8"];
  const chessState = playMoves(ChessState.starting(), [
    ...knightDance,
    ...knightDance,
  ]);
  expect(getGameStatus(chessState)).toStrictEqual({
    legalMoves: [],
    gameOver: true,
    reason: "threefold repetition",
    message: "Draw - Threefold repetition - 4 and 8 half moves ago",
    winner: null,
  });
});

test("threefold repetition counts castling rights", () => {
  // the first position can still castle, the others can't
  const kingDance = ["e1e2", "e8e7", "e2e1", "e7e8"];
  const start = ChessState.fromFen("4k3/8/8/8/8/8/8/4K2R w K - 0 1");
  const twice = playMoves(start, [...kingDance, ...kingDance]);
  expect(getGameStatus(twice).gameOver).toBe(false);
  const threeTimes = playMoves(twice, kingDance);
  expect(getGameStatus(threeTimes).reason).toBe("threefold repetition");
});

test("threefold repetition ignores an en passant square nobody can use", () => {
  const kingDance = ["e8e7", "e1d2", "e7e8", "d2e1"];
  const chessState = playMoves(
    ChessState.fromFen("4k3/8/8/8/8/8/4P2R/4K3 w - - 0 1"),
    ["e2e4", ...kingDance, ...kingDance]
  );
  expect(getGameStatus(chessState).reason).toBe("threefold repetition");
});

test.each([
  ["king vs king", "4k3/8/8/8/8/8/8/4K3 w - - 0 1", true],
  ["king and knight vs king", "4k3/8/8/8/8/8/8/3NK3 w - - 0 1", true],
  ["king and bishop vs king", "4k3/8/8/8/8/8/8/2B1K3 w - - 0 1", true],
  ["bishops all on one color", "4kb2/8/8/8/8/8/8/2B1K3 w - - 0 1", true],
  ["bishops on both colors", "4kb2/8/8/8/8/8/8/3BK3 w - - 0 1", false],
  ["knight vs knight", "4k3/8/8/3n4/8/8/8/3NK3 w - - 0 1", false],
  ["bishop vs knight", "4k3/8/8/3n4/8/8/8/2B1K3 w - - 0 1", false],
  ["two knights", "4k3/8/8/8/8/8/8/2NNK3 w - - 0 1", false],
  ["a pawn", "4k3/8/8/8/8/8/4P3/4K3 w - - 0 1", false],
])("insufficient material: %s", (name, fen, isDraw) => {
  const status = getGameStatus(ChessState.fromFen(fen));
  expect(status.reason === "insufficient material").toBe(isDraw);
});
