import { TaskView } from "@/components/TaskView";
import type { Task } from "@/types";
import { useState } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const EmptyState = () => (
  <View style={styles.emptyState}>
    <Text style={styles.emptyIcon}>📝</Text>
    <Text style={styles.emptyTitle}>No hay tareas todavía</Text>
    <Text style={styles.emptySubtitle}>Agrega una arriba para empezar</Text>
  </View>
);

const TodoListScreen = () => {
  const [nuevaTarea, setNuevaTarea] = useState<string>("");
  const [listaTareas, setListaTareas] = useState<Task[]>([]);

  const puedeAgregar = nuevaTarea.trim() !== "";
  const completadas = listaTareas.filter(
    (tarea) => tarea.status === "completed",
  ).length;

  const handleAddTask = () => {
    if (!puedeAgregar) return;
    setListaTareas((tareasAnteriores) => [
      ...tareasAnteriores,
      { task: nuevaTarea.trim(), status: "pending" },
    ]);
    setNuevaTarea("");
  };

  const handleBorrarTarea = (index: number) => {
    setListaTareas((tareas) => tareas.filter((_, i) => i !== index));
  };

  const handleToggleTarea = (index: number) => {
    setListaTareas((tareas) =>
      tareas.map((task, i) =>
        i === index
          ? {
              ...task,
              status: task.status === "completed" ? "pending" : "completed",
            }
          : task,
      ),
    );
  };

  const handleRenderListItem = ({
    item,
    index,
  }: {
    item: Task;
    index: number;
  }) => (
    <TaskView
      task={item}
      deleteTask={() => handleBorrarTarea(index)}
      toggleTask={() => handleToggleTarea(index)}
    />
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Mis tareas</Text>
          <Text style={styles.subtitle}>
            {listaTareas.length === 0
              ? "Agrega tu primera tarea"
              : `${completadas} de ${listaTareas.length} completadas`}
          </Text>
        </View>

        <View style={styles.inputRow}>
          <TextInput
            placeholder="Escribe tu tarea"
            placeholderTextColor="#9CA3AF"
            style={styles.textInput}
            value={nuevaTarea}
            onChangeText={setNuevaTarea}
            onSubmitEditing={handleAddTask}
            returnKeyType="done"
            accessibilityLabel="Nueva tarea"
          />
          <Pressable
            onPress={handleAddTask}
            disabled={!puedeAgregar}
            accessibilityRole="button"
            accessibilityLabel="Agregar tarea"
            android_ripple={{ color: "rgba(255, 255, 255, 0.25)" }}
            style={({ pressed }) => [
              styles.addButton,
              !puedeAgregar && styles.addButtonDisabled,
              pressed && styles.addButtonPressed,
            ]}
          >
            <Text style={styles.addButtonText}>+</Text>
          </Pressable>
        </View>

        <FlatList
          data={listaTareas}
          renderItem={handleRenderListItem}
          keyExtractor={(_, index) => index.toString()}
          contentContainerStyle={styles.listContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={EmptyState}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  header: {
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#111827",
  },
  subtitle: {
    fontSize: 14,
    color: "#6B7280",
    marginTop: 4,
  },
  inputRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 20,
  },
  textInput: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
    fontSize: 16,
    color: "#111827",
  },
  addButton: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: "#2563EB",
    alignItems: "center",
    justifyContent: "center",
  },
  addButtonDisabled: {
    backgroundColor: "#BFDBFE",
  },
  addButtonPressed: {
    opacity: 0.85,
  },
  addButtonText: {
    color: "#FFFFFF",
    fontSize: 26,
    fontWeight: "600",
    lineHeight: 30,
  },
  listContent: {
    flexGrow: 1,
    paddingBottom: 24,
  },
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 48,
  },
  emptyIcon: {
    fontSize: 40,
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 4,
    textAlign: "center",
  },
  emptySubtitle: {
    fontSize: 14,
    color: "#6B7280",
    textAlign: "center",
  },
});

export default TodoListScreen;
