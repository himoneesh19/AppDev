import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

interface TaskBadgeProps {
  label: string;
  onPress: () => void;
}

export const TaskBadge: React.FC<TaskBadgeProps> = ({ label, onPress }) => {
  return (
    <TouchableOpacity
      testID="task-badge-button"
      style={styles.badge}
      onPress={onPress}
    >
      <Text style={styles.text}>{label}</Text>
    </TouchableOpacity>
  );
};

export default TaskBadge;

const styles = StyleSheet.create({
  badge: {
    padding: 8,
    backgroundColor: "#007AFF",
    borderRadius: 6,
  },
  text: {
    color: "#FFF",
    fontWeight: "600",
  },
});
