import React from 'react';

const Material = ({ color }) => <meshStandardMaterial color={color} />;

export const Pawn = ({ position, color, onClick }) => (
  <group position={position} onClick={onClick}>
    <mesh position={[0, 0.5, 0]}>
      <cylinderGeometry args={[0.3, 0.4, 1, 16]} />
      <Material color={color} />
    </mesh>
    <mesh position={[0, 1.2, 0]}>
      <sphereGeometry args={[0.3, 16, 16]} />
      <Material color={color} />
    </mesh>
  </group>
);

export const Rook = ({ position, color, onClick }) => (
  <group position={position} onClick={onClick}>
    <mesh position={[0, 0.75, 0]}>
      <boxGeometry args={[0.6, 1.5, 0.6]} />
      <Material color={color} />
    </mesh>
  </group>
);

export const Knight = ({ position, color, onClick }) => (
  <group position={position} onClick={onClick}>
    <mesh position={[0, 0.5, 0]}>
      <cylinderGeometry args={[0.3, 0.4, 1, 16]} />
      <Material color={color} />
    </mesh>
    <mesh position={[0, 1.2, 0.2]}>
        <boxGeometry args={[0.3, 0.6, 0.6]} />
        <Material color={color} />
    </mesh>
  </group>
);

export const Bishop = ({ position, color, onClick }) => (
  <group position={position} onClick={onClick}>
     <mesh position={[0, 0.6, 0]}>
      <cylinderGeometry args={[0.3, 0.4, 1.2, 16]} />
      <Material color={color} />
    </mesh>
    <mesh position={[0, 1.4, 0]}>
      <coneGeometry args={[0.3, 0.6, 16]} />
      <Material color={color} />
    </mesh>
  </group>
);

export const Queen = ({ position, color, onClick }) => (
  <group position={position} onClick={onClick}>
    <mesh position={[0, 0.75, 0]}>
      <cylinderGeometry args={[0.35, 0.45, 1.5, 16]} />
      <Material color={color} />
    </mesh>
    <mesh position={[0, 1.7, 0]}>
      <sphereGeometry args={[0.4, 16, 16]} />
      <Material color={color} />
    </mesh>
  </group>
);

export const King = ({ position, color, onClick }) => (
  <group position={position} onClick={onClick}>
     <mesh position={[0, 0.9, 0]}>
      <cylinderGeometry args={[0.4, 0.5, 1.8, 16]} />
      <Material color={color} />
    </mesh>
    <mesh position={[0, 2, 0]}>
      <boxGeometry args={[0.3, 0.3, 0.3]} />
      <Material color={color} />
    </mesh>
  </group>
);
