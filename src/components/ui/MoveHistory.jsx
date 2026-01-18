import React, { useRef, useEffect } from 'react';
import { ScrollView, Text, StyleSheet, View } from 'react-native';

export const MoveHistory = ({ history }) => {
    const scrollViewRef = useRef();

    useEffect(() => {
        scrollViewRef.current?.scrollToEnd({ animated: true });
    }, [history]);

    // Format pairs of moves
    const formattedHistory = [];
    for (let i = 0; i < history.length; i += 2) {
        formattedHistory.push({
            num: Math.floor(i / 2) + 1,
            white: history[i],
            black: history[i + 1]
        });
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>History</Text>
            <ScrollView
                style={styles.scroll}
                ref={scrollViewRef}
            >
                {formattedHistory.map((item, index) => (
                    <View key={index} style={styles.moveRow}>
                        <Text style={styles.moveNum}>{item.num}.</Text>
                        <Text style={styles.moveText}>{item.white.san}</Text>
                        <Text style={styles.moveText}>{item.black ? item.black.san : ''}</Text>
                    </View>
                ))}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10,
        backgroundColor: '#f9f9f9',
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 5
    },
    scroll: {
        flex: 1,
    },
    moveRow: {
        flexDirection: 'row',
        marginBottom: 4
    },
    moveNum: {
        width: 30,
        fontWeight: 'bold'
    },
    moveText: {
        width: 60,
        fontSize: 16
    }
});
