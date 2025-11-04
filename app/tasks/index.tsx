import {
    FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useState } from "react";
import { useLocalSearchParams } from "expo-router";

export default function TaskScreen() {
    const [task, setTask] = useState("");
    const [tasks, setTasks] = useState<string[]>([]);
    const {name} = useLocalSearchParams();

    const addTask = () => {
        if(!task.trim()) return;
        setTasks([...tasks, task]);
        setTask("");
    }

    const removeTask = (index: number) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };
  
  return (
    <View style={styles.container}>
      <Text>{name}</Text>
      <Text style={styles.title}>My Tasks</Text>

      <View style={styles.inputContainer}>
        <TextInput style = {styles.input} placeholder="Enter A Task" value={task} onChangeText={setTask} />
        <TouchableOpacity style={styles.addButton} onPress={addTask}>
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>

       <FlatList
        data={tasks}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item, index }) => (
          <TouchableOpacity onPress={() => removeTask(index)}>
            <Text style={styles.taskItem}>{item}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 2, backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  inputContainer: { flexDirection: "row", marginBottom: 20 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    padding: 10,
  },
  addButton: {
    backgroundColor: "blue",
    marginLeft: 10,
    borderRadius: 5,
    paddingHorizontal: 15,
    justifyContent: "center",
  },
  addButtonText: { color: "#fff", fontSize: 20, fontWeight: "bold" },
  taskItem: {
    fontSize: 18,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
});
