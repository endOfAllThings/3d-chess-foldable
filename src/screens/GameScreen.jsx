import React, { useState, useEffect, useMemo } from 'react';
import { View, useWindowDimensions, SafeAreaView, Switch, Text, Alert, TouchableOpacity } from 'react-native';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { ChessGame } from '../game/ChessLogic';
import { Board } from '../components/3d/Board';
import { GameControls } from '../components/ui/GameControls';
import { MoveHistory } from '../components/ui/MoveHistory';

export const GameScreen = () => {
    const { width, height } = useWindowDimensions();
    const isLandscape = width > height;

    const game = useMemo(() => new ChessGame(), []);
    const [fen, setFen] = useState(game.getFen());
    const [history, setHistory] = useState([]);
    const [turn, setTurn] = useState(game.getTurn());
    const [selectedSquare, setSelectedSquare] = useState(null);
    const [validMoves, setValidMoves] = useState([]);

    const [difficulty, setDifficulty] = useState(1);
    const [playerColor, setPlayerColor] = useState('w');
    const [gameMode, setGameMode] = useState('ai'); // 'ai' or 'pvp'
    const [tabletopMode, setTabletopMode] = useState(false);

    // Camera State: 'top' or 'side'
    const [cameraView, setCameraView] = useState('top');

    const updateState = () => {
        setFen(game.getFen());
        setHistory(game.getHistory());
        setTurn(game.getTurn());
        setSelectedSquare(null);
        setValidMoves([]);

        if (game.isGameOver()) {
            let msg = 'Game Over';
            if (game.isCheckmate()) msg = 'Checkmate!';
            else if (game.isDraw()) msg = 'Draw!';
            Alert.alert('Game Over', msg);
        }
    };

    const handleSquareClick = (square) => {
        if (selectedSquare) {
            const moves = game.moves({ square: selectedSquare, verbose: true });
            const move = moves.find(m => m.to === square);

            if (move) {
                game.makeMove(move.san);
                updateState();
                return;
            }
        }

        const piece = game.chess.get(square);

        if (piece) {
            const isMyPiece = gameMode === 'pvp' ? piece.color === turn : (piece.color === turn && piece.color === playerColor);

            if (isMyPiece) {
                setSelectedSquare(square);
                const moves = game.moves({ square: square, verbose: true });
                setValidMoves(moves.map(m => m.to));
            } else {
                setSelectedSquare(null);
                setValidMoves([]);
            }
        } else {
            setSelectedSquare(null);
            setValidMoves([]);
        }
    };

    useEffect(() => {
        if (gameMode === 'ai' && !game.isGameOver() && turn !== playerColor) {
            const timer = setTimeout(() => {
                const bestMove = game.getBestMove(difficulty);
                if (bestMove) {
                    game.makeMove(bestMove);
                    updateState();
                }
            }, 500);
            return () => clearTimeout(timer);
        }
    }, [turn, playerColor, difficulty, gameMode, game]);

    const onUndo = () => {
        const move = game.undo();
        if (move && gameMode === 'ai') {
             game.undo();
        }
        updateState();
    };

    const onRedo = () => {
        game.redo();
        if (gameMode === 'ai') {
            game.redo();
        }
        updateState();
    };

    const onReset = () => {
        game.reset();
        updateState();
    };

    const onHint = () => {
        const move = game.getBestMove(3);
        if (move) {
            Alert.alert("Hint", `Try moving to: ${move.to}`);
        }
    };

    const isTabletopOrPortrait = tabletopMode || !isLandscape;

    const containerStyle = {
        flex: 1,
        flexDirection: isTabletopOrPortrait ? 'column' : 'row',
        backgroundColor: '#333'
    };

    const boardContainerStyle = {
        flex: isTabletopOrPortrait ? 1 : 2,
        height: isTabletopOrPortrait ? '50%' : '100%'
    };

    const controlsContainerStyle = {
         flex: 1,
         backgroundColor: '#fff',
         padding: 10
    };

    const boardRotation = (playerColor === 'b' && gameMode === 'ai') ? [0, Math.PI, 0] : [0, 0, 0];

    // Determine camera position based on view state
    // Top view: directly above
    // Side view: angled perspective
    const cameraPosition = cameraView === 'top' ? [0, 10, 0] : [0, 6, 8];

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#333' }}>
             <View style={{position: 'absolute', top: 40, right: 20, zIndex: 100, flexDirection: 'row', alignItems: 'center'}}>
                 <Text style={{color: 'white', marginRight: 10}}>Tabletop</Text>
                 <Switch value={tabletopMode} onValueChange={setTabletopMode} />
                 <Text style={{color: 'white', marginLeft: 10, marginRight: 10}}>PvP</Text>
                 <Switch value={gameMode === 'pvp'} onValueChange={(v) => setGameMode(v ? 'pvp' : 'ai')} />
             </View>

            <View style={{position: 'absolute', top: 40, left: 20, zIndex: 100, flexDirection: 'row', alignItems: 'center'}}>
                 <TouchableOpacity onPress={() => setCameraView('top')} style={{marginRight: 10, backgroundColor: cameraView === 'top' ? '#666' : '#444', padding: 5, borderRadius: 5}}>
                     <Text style={{color: 'white'}}>Top View</Text>
                 </TouchableOpacity>
                 <TouchableOpacity onPress={() => setCameraView('side')} style={{backgroundColor: cameraView === 'side' ? '#666' : '#444', padding: 5, borderRadius: 5}}>
                     <Text style={{color: 'white'}}>Side View</Text>
                 </TouchableOpacity>
             </View>

            <View style={containerStyle}>
                <View style={boardContainerStyle}>
                    <Canvas shadows>
                        <PerspectiveCamera makeDefault position={cameraPosition} fov={50} />
                        <OrbitControls enablePan={false} />
                        <ambientLight intensity={0.5} />
                        <pointLight position={[10, 10, 10]} />
                        <group rotation={boardRotation}>
                            <Board
                                board={game.chess.board()}
                                onSquareClick={handleSquareClick}
                                selectedSquare={selectedSquare}
                                validMoves={validMoves}
                            />
                        </group>
                    </Canvas>
                </View>

                <View style={controlsContainerStyle}>
                     <MoveHistory history={history} />
                     <GameControls
                        onUndo={onUndo}
                        onRedo={onRedo}
                        onReset={onReset}
                        onHint={onHint}
                        difficulty={difficulty}
                        setDifficulty={setDifficulty}
                        playerColor={playerColor}
                        setPlayerColor={setPlayerColor}
                     />
                </View>
            </View>
        </SafeAreaView>
    );
};
