import React from 'react';
import { Text, Billboard } from '@react-three/drei';

// Using Billboard ensures the text always faces the camera, providing a "2D Sprite" effect
// that is legible from any angle (Top or Side) and never upside-down.
const PieceText = ({ symbol, color, position, onClick }) => {
  // Determine outline color based on piece color.
  // We use hex codes in Board.jsx: #FFFFFF for white pieces, #000000 for black pieces.
  const isWhitePiece = color === '#FFFFFF' || color === 'white' || color === '#fff';
  const outlineColor = isWhitePiece ? 'black' : 'white';

  return (
    <group position={position} onClick={onClick}>
      <Billboard follow={true} lockX={false} lockY={false} lockZ={false}>
        <Text
          color={color}
          fontSize={0.8}
          position={[0, 0.4, 0]} // Center vertically relative to the square
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.05}
          outlineColor={outlineColor}
        >
          {symbol}
        </Text>
      </Billboard>
    </group>
  );
};

export const Pawn = (props) => <PieceText symbol="♟" {...props} />;
export const Rook = (props) => <PieceText symbol="♜" {...props} />;
export const Knight = (props) => <PieceText symbol="♞" {...props} />;
export const Bishop = (props) => <PieceText symbol="♝" {...props} />;
export const Queen = (props) => <PieceText symbol="♛" {...props} />;
export const King = (props) => <PieceText symbol="♚" {...props} />;
