import { Chess } from 'chess.js';

export class ChessGame {
    constructor(fen = null) {
        this.chess = new Chess(fen || undefined);
        this.historyStack = []; // To store moves for redo
    }

    reset() {
        this.chess.reset();
        this.historyStack = [];
    }

    makeMove(move) {
        try {
            const result = this.chess.move(move);
            if (result) {
                this.historyStack = []; // Clear redo stack on new move
                return result;
            }
        } catch (e) {
            return null;
        }
        return null;
    }

    undo() {
        const move = this.chess.undo();
        if (move) {
            this.historyStack.push(move);
            return move;
        }
        return null;
    }

    redo() {
        if (this.historyStack.length > 0) {
            const move = this.historyStack.pop();
            return this.chess.move(move);
        }
        return null;
    }

    getFen() {
        return this.chess.fen();
    }

    getHistory() {
        return this.chess.history({ verbose: true });
    }

    isGameOver() {
        return this.chess.isGameOver();
    }

    isCheckmate() {
        return this.chess.isCheckmate();
    }

    isDraw() {
        return this.chess.isDraw();
    }

    getTurn() {
        return this.chess.turn(); // 'w' or 'b'
    }

    moves(options) {
        return this.chess.moves(options);
    }

    getBestMove(depth = 2) {
        const moves = this.chess.moves();
        if (moves.length === 0) return null;

        let bestMove = null;
        let bestValue = this.chess.turn() === 'w' ? -Infinity : Infinity;
        const isMaximizing = this.chess.turn() === 'w';

        for (const move of moves) {
            this.chess.move(move);
            const value = this.minimax(depth - 1, -Infinity, Infinity, !isMaximizing);
            this.chess.undo();

            if (isMaximizing) {
                if (value > bestValue) {
                    bestValue = value;
                    bestMove = move;
                }
            } else {
                if (value < bestValue) {
                    bestValue = value;
                    bestMove = move;
                }
            }
        }
        return bestMove;
    }

    minimax(depth, alpha, beta, isMaximizing) {
        if (depth === 0 || this.chess.isGameOver()) {
            return this.evaluateBoard();
        }

        const moves = this.chess.moves();

        if (isMaximizing) {
            let maxEval = -Infinity;
            for (const move of moves) {
                this.chess.move(move);
                const evalVal = this.minimax(depth - 1, alpha, beta, false);
                this.chess.undo();
                maxEval = Math.max(maxEval, evalVal);
                alpha = Math.max(alpha, evalVal);
                if (beta <= alpha) break;
            }
            return maxEval;
        } else {
            let minEval = Infinity;
            for (const move of moves) {
                this.chess.move(move);
                const evalVal = this.minimax(depth - 1, alpha, beta, true);
                this.chess.undo();
                minEval = Math.min(minEval, evalVal);
                beta = Math.min(beta, evalVal);
                if (beta <= alpha) break;
            }
            return minEval;
        }
    }

    evaluateBoard() {
        const pieceValues = {
            p: 10,
            n: 30,
            b: 30,
            r: 50,
            q: 90,
            k: 900
        };

        let totalEvaluation = 0;
        const board = this.chess.board();

        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                const piece = board[row][col];
                if (piece) {
                    const value = pieceValues[piece.type];
                    if (piece.color === 'w') {
                        totalEvaluation += value;
                    } else {
                        totalEvaluation -= value;
                    }
                }
            }
        }
        return totalEvaluation;
    }
}
