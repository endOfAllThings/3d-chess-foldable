import React from 'react';
import { Pawn, Rook, Knight, Bishop, Queen, King } from './Pieces';

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const RANKS = [8, 7, 6, 5, 4, 3, 2, 1];

const Square = ({ position, color, onClick, selected, highlight }) => (
    <mesh position={position} rotation={[-Math.PI / 2, 0, 0]} onClick={onClick}>
        <planeGeometry args={[1, 1]} />
        <meshStandardMaterial color={selected ? 'yellow' : highlight ? '#769656' : color} />
    </mesh>
);

const PieceRenderer = ({ type, color, position, onClick }) => {
    // For 2D flat pieces, we use distinct colors for clarity
    const props = { position, color: color === 'w' ? '#FFFFFF' : '#000000', onClick };
    switch (type) {
        case 'p': return <Pawn {...props} />;
        case 'r': return <Rook {...props} />;
        case 'n': return <Knight {...props} />;
        case 'b': return <Bishop {...props} />;
        case 'q': return <Queen {...props} />;
        case 'k': return <King {...props} />;
        default: return null;
    }
};

export const Board = ({ board, onSquareClick, selectedSquare, validMoves = [] }) => {
    const squares = [];

    for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
            const squareColor = (row + col) % 2 === 0 ? '#f0d9b5' : '#b58863';
            const file = FILES[col];
            const rank = RANKS[row];
            const squareName = `${file}${rank}`;

            const x = col - 3.5;
            const z = row - 3.5;

            const piece = board[row][col];

            const isSelected = selectedSquare === squareName;
            const isHighlight = validMoves.includes(squareName);

            squares.push(
                <React.Fragment key={squareName}>
                    <Square
                        position={[x, 0, z]}
                        color={squareColor}
                        onClick={(e) => {
                            e.stopPropagation();
                            onSquareClick(squareName);
                        }}
                        selected={isSelected}
                        highlight={isHighlight}
                    />
                    {piece && (
                        <PieceRenderer
                            type={piece.type}
                            color={piece.color}
                            position={[x, 0, z]}
                            onClick={(e) => {
                                e.stopPropagation();
                                onSquareClick(squareName);
                            }}
                        />
                    )}
                </React.Fragment>
            );
        }
    }

    return <group>{squares}</group>;
};
