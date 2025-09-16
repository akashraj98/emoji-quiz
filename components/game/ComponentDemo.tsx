import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Category, Difficulty } from '../../data/types';
import { ProgressBar } from './ProgressBar';
import { ScoreDisplay } from './ScoreDisplay';

/**
 * Demo component to showcase ScoreDisplay and ProgressBar components
 * This is for testing and demonstration purposes
 */
export function ComponentDemo() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        {/* ScoreDisplay Examples */}
        <ScoreDisplay
          score={1500}
          category={Category.MOVIES}
          difficulty={Difficulty.MEDIUM}
          hintsUsed={2}
          testID="score-display-1"
        />
        
        <ScoreDisplay
          score={2750}
          category={Category.SONGS}
          difficulty={Difficulty.HARD}
          hintsUsed={0}
          testID="score-display-2"
        />
        
        <ScoreDisplay
          score={850}
          category={Category.PHRASES}
          difficulty={Difficulty.EASY}
          hintsUsed={1}
          testID="score-display-3"
        />
      </View>
      
      <View style={styles.section}>
        {/* ProgressBar Examples */}
        <ProgressBar
          current={3}
          total={10}
          label="Puzzle Progress"
          testID="progress-bar-1"
        />
        
        <ProgressBar
          current={7}
          total={10}
          label="Category Progress"
          showPercentage={true}
          animated={true}
          testID="progress-bar-2"
        />
        
        <ProgressBar
          current={10}
          total={10}
          label="Game Complete"
          color="#22c55e"
          testID="progress-bar-3"
        />
        
        <ProgressBar
          current={2}
          total={5}
          label="Small Progress"
          showPercentage={false}
          testID="progress-bar-4"
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  section: {
    padding: 10,
  },
});