import React from 'react';
import { View, Button, Text, StyleSheet } from 'react-native';

export const GameControls = ({ onUndo, onRedo, onReset, onHint, difficulty, setDifficulty, playerColor, setPlayerColor }) => {
    return (
        <View style={styles.container}>
            <View style={styles.row}>
                <Button title="Undo" onPress={onUndo} />
                <Button title="Redo" onPress={onRedo} />
                <Button title="Hint" onPress={onHint} />
            </View>
            <View style={styles.row}>
                <Button title="New Game" onPress={onReset} color="red" />
            </View>
            <View style={styles.settings}>
                <View style={styles.settingRow}>
                    <Text>AI Level: {difficulty}</Text>
                    <Button title="Easy" onPress={() => setDifficulty(1)} disabled={difficulty === 1} />
                    <Button title="Hard" onPress={() => setDifficulty(3)} disabled={difficulty === 3} />
                </View>
                 <View style={styles.settingRow}>
                    <Text>Play as: {playerColor === 'w' ? 'White' : 'Black'}</Text>
                    <Button title="Switch" onPress={() => setPlayerColor(c => c === 'w' ? 'b' : 'w')} />
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 10,
        backgroundColor: '#fff',
        borderTopWidth: 1,
        borderColor: '#ccc'
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 10
    },
    settings: {
        marginTop: 10,
        borderTopWidth: 1,
        borderColor: '#eee',
        paddingTop: 10
    },
    settingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 5
    }
});
