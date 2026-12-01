import type { Task } from "@/types";
import { Pressable, StyleSheet, Text, View } from "react-native";

type TaskViewProps = {
  task: Task;
  deleteTask: () => void;
  toggleTask: () => void;
};

export const TaskView = ({ task, deleteTask, toggleTask }: TaskViewProps) => {
  const completed = task.status === "completed";

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text
          style={[styles.taskText, completed && styles.taskTextCompleted]}
          numberOfLines={3}
        >
          {task.task}
        </Text>
        <View
          style={[
            styles.badge,
            completed ? styles.badgeCompleted : styles.badgePending,
          ]}
        >
          <Text
            style={[
              styles.badgeText,
              completed ? styles.badgeTextCompleted : styles.badgeTextPending,
            ]}
          >
            {completed ? "Completada" : "Pendiente"}
          </Text>
        </View>
      </View>

      <View style={styles.actions}>
        <Pressable
          onPress={toggleTask}
          accessibilityRole="button"
          accessibilityLabel={
            completed ? "Marcar tarea como no completada" : "Completar tarea"
          }
          android_ripple={{ color: "rgba(255, 255, 255, 0.2)" }}
          style={({ pressed }) => [
            styles.button,
            completed ? styles.buttonReopen : styles.buttonComplete,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.buttonIcon}>{completed ? "↺" : "✓"}</Text>
          <Text style={styles.buttonText}>
            {completed ? "Desmarcar" : "Completar"}
          </Text>
        </Pressable>

        <Pressable
          onPress={deleteTask}
          accessibilityRole="button"
          accessibilityLabel="Eliminar tarea"
          android_ripple={{ color: "rgba(255, 255, 255, 0.2)" }}
          style={({ pressed }) => [
            styles.button,
            styles.buttonDelete,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.buttonIcon}>✕</Text>
          <Text style={styles.buttonText}>Eliminar</Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    marginBottom: 12,
  },
  taskText: {
    flex: 1,
    fontSize: 16,
    lineHeight: 22,
    fontWeight: "500",
    color: "#111827",
  },
  taskTextCompleted: {
    color: "#9CA3AF",
    textDecorationLine: "line-through",
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  badgePending: {
    backgroundColor: "#FEF3C7",
  },
  badgeCompleted: {
    backgroundColor: "#DCFCE7",
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "600",
  },
  badgeTextPending: {
    color: "#92400E",
  },
  badgeTextCompleted: {
    color: "#166534",
  },
  actions: {
    flexDirection: "row",
    gap: 10,
  },
  button: {
    flex: 1,
    minHeight: 44,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    overflow: "hidden",
  },
  buttonComplete: {
    backgroundColor: "#16A34A",
  },
  buttonDelete: {
    backgroundColor: "#DC2626",
  },
  buttonReopen: {
    backgroundColor: "#64748B",
  },
  buttonPressed: {
    opacity: 0.85,
  },
  buttonIcon: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  buttonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FFFFFF",
  },
});
