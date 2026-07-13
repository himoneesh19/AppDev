import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export type TaskItemData = {
  id: string;
  title: string;
  isCompleted: boolean;
};

type TaskItemProps = {
  task: TaskItemData;
  onToggleComplete: (taskId: string) => void;
  onDelete: (taskId: string) => void;
};

export default function TaskItem({ task, onToggleComplete, onDelete }: TaskItemProps) {
  return (
    <View style={styles.row}>
      <Pressable
        style={[styles.checkbox, task.isCompleted && styles.checkboxCompleted]}
        onPress={() => onToggleComplete(task.id)}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: task.isCompleted }}
      >
        {task.isCompleted ? <Text style={styles.checkmark}>✓</Text> : null}
      </Pressable>

      <Pressable style={styles.content} onPress={() => onToggleComplete(task.id)}>
        <Text style={[styles.title, task.isCompleted && styles.titleCompleted]}>
          {task.title}
        </Text>
      </Pressable>

      <Pressable
        onPress={() => onDelete(task.id)}
        style={styles.deleteButton}
        accessibilityRole="button"
        accessibilityLabel={`Delete ${task.title}`}
      >
        <Text style={styles.deleteText}>×</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: 10,
    borderRadius: 14,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#7c8cff',
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxCompleted: {
    backgroundColor: '#7c8cff',
    borderColor: '#7c8cff',
  },
  checkmark: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    color: '#1f2937',
    fontWeight: '500',
  },
  titleCompleted: {
    textDecorationLine: 'line-through',
    color: '#9ca3af',
    opacity: 0.75,
  },
  deleteButton: {
    marginLeft: 10,
    padding: 4,
  },
  deleteText: {
    fontSize: 22,
    color: '#ef4444',
    fontWeight: '600',
  },
});
