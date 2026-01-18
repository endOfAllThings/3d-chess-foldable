import { ChessGame } from './ChessLogic.js';

const game = new ChessGame();
console.log('Initial FEN:', game.getFen());

// Test Best Move
const bestMove = game.getBestMove(2);
console.log('Best Move:', bestMove);

if (bestMove) {
    console.log('AI Test Passed');
} else {
    console.log('AI Test Failed');
}
