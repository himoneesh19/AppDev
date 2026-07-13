import { Link } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
    FlatList,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import TaskItem, { type TaskItemData } from '../src/components/TaskItem';

type TaskFilter = 'all' | 'active' | 'completed';

const placeholderTasks: TaskItemData[] = [
  { id: 'task-1', title: 'Review sprint notes', isCompleted: false },
  { id: 'task-2', title: 'Prep for stand-up', isCompleted: true },
  { id: 'task-3', title: 'Send follow-up email', isCompleted: false },
];

const filterTabs: { key: TaskFilter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'completed', label: 'Completed' },
];

export default function DailyTasksScreen() {
  const [tasks, setTasks] = useState<TaskItemData[]>(placeholderTasks);
  const [taskInput, setTaskInput] = useState('');
  const [activeFilter, setActiveFilter] = useState<TaskFilter>('all');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const trimmedInput = taskInput.trim();
  const isOverLimit = taskInput.length > 80;
  const isAddDisabled = trimmedInput.length === 0 || isOverLimit;

  const visibleTasks = useMemo(() => {
    switch (activeFilter) {
      case 'active':
        return tasks.filter((task) => !task.isCompleted);
      case 'completed':
        return tasks.filter((task) => task.isCompleted);
      default:
        return tasks;
    }
  }, [activeFilter, tasks]);

  const handleAddTask = () => {
    if (isAddDisabled) {
      return;
    }

    const newTask: TaskItemData = {
      id: `task-${Date.now()}`,
      title: trimmedInput,
      isCompleted: false,
    };

    setTasks((currentTasks) => [newTask, ...currentTasks]);
    setTaskInput('');
  };

  const handleToggleComplete = (taskId: string) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, isCompleted: !task.isCompleted } : task,
      ),
    );
  };

  const handleDelete = (taskId: string) => {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== taskId));
  };

  const handleRefresh = () => {
    setIsRefreshing(true);

    window.setTimeout(() => {
      setTasks(placeholderTasks.map((task) => ({ ...task })));
      setTaskInput('');
      setActiveFilter('all');
      setIsRefreshing(false);
    }, 1500);
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Daily Tasks</Text>
            <Text style={styles.headerSubtitle}>A calm way to capture your day.</Text>
            <Link href="/people" style={styles.directoryLink}>
              Open Mini Directory
            </Link>
          </View>

          <View style={styles.inputCard}>
            <TextInput
              value={taskInput}
              onChangeText={setTaskInput}
              placeholder="Add a task for today"
              placeholderTextColor="#94a3b8"
              style={styles.input}
              maxLength={80}
            />

            <View style={styles.inputActions}>
              <Pressable
                onPress={handleAddTask}
                style={[styles.addButton, isAddDisabled && styles.addButtonDisabled]}
                disabled={isAddDisabled}
              >
                <Text style={styles.addButtonText}>Add Task</Text>
              </Pressable>
            </View>

            {isOverLimit ? (
              <Text style={styles.errorText}>Keep the task title under 80 characters.</Text>
            ) : null}
          </View>

          <View style={styles.tabsRow}>
            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab.key;

              return (
                <Pressable
                  key={tab.key}
                  onPress={() => setActiveFilter(tab.key)}
                  style={[styles.tabButton, isActive && styles.tabButtonActive]}
                >
                  <Text style={[styles.tabButtonText, isActive && styles.tabButtonTextActive]}>
                    {tab.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <FlatList
            data={visibleTasks}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TaskItem
                task={item}
                onToggleComplete={handleToggleComplete}
                onDelete={handleDelete}
              />
            )}
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <View style={styles.emptyState}>
                <Text style={styles.emptyStateTitle}>Nothing here yet</Text>
                <Text style={styles.emptyStateText}>
                  {activeFilter === 'completed'
                    ? 'Completed tasks will appear here once you check them off.'
                    : 'Add a task or switch filters to see your plan come to life.'}
                </Text>
              </View>
            }
          />
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f4f7ff',
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#f4f7ff',
  },
  header: {
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#111827',
  },
  headerSubtitle: {
    marginTop: 4,
    fontSize: 14,
    color: '#64748b',
  },
  directoryLink: {
    marginTop: 8,
    color: '#4f46e5',
    fontWeight: '700',
  },
  inputCard: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 14,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  input: {
    borderWidth: 1,
    borderColor: '#dbe3f0',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: '#111827',
  },
  inputActions: {
    marginTop: 10,
    alignItems: 'flex-end',
  },
  addButton: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: '#4f46e5',
  },
  addButtonDisabled: {
    backgroundColor: '#c7d2fe',
  },
  addButtonText: {
    color: '#ffffff',
    fontWeight: '700',
  },
  errorText: {
    marginTop: 8,
    color: '#dc2626',
    fontSize: 12,
  },
  tabsRow: {
    flexDirection: 'row',
    marginBottom: 12,
    gap: 8,
  },
  tabButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: '#eef2ff',
  },
  tabButtonActive: {
    backgroundColor: '#4f46e5',
  },
  tabButtonText: {
    color: '#4338ca',
    fontWeight: '700',
  },
  tabButtonTextActive: {
    color: '#ffffff',
  },
  listContent: {
    paddingBottom: 16,
  },
  emptyState: {
    marginTop: 16,
    padding: 18,
    borderRadius: 16,
    backgroundColor: '#ffffff',
    alignItems: 'center',
  },
  emptyStateTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 6,
  },
  emptyStateText: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'center',
    lineHeight: 20,
  },
});
