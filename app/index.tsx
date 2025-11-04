import {
  Alert,
  Button,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useState } from "react";
import { Link } from "expo-router";
import { useRouter } from "expo-router";

export default function index() {
  const handlePress = () => {
    Alert.alert("Hello Iyanu, you are doing a great job");
  };
  const handleSubmit = () => {
    Alert.alert("now it's working ");
  };

  const handleContactMe = () => {
    Alert.alert("Now you've met me! ");
  };

  const [name, setName] = useState<string>("");
  const [task, setTask] = useState<string>("");
  const [tasks, setTasks] = useState<string[]>([]);

  const handleTask = () => {
    setTasks([...tasks, task]);
  };

  return (
    <View style={styles.container}>
      <View>
        <Link href="/LearningCrude">Learning Crude</Link>
        <Link href="/posts">TitlePage</Link>
        <Text>Data fetching and Api Routing </Text>
        <Link href="/learning-route">Learning route</Link>
      </View>

      <Text>The Exercise</Text>
      <Link href={{ pathname: "/about", params: { name: "monkey-monkey" } }}>
        About
      </Link>
      <Link href="/tasks">Task</Link>

      <View>
        <Text>sffsf</Text>
        <Text>Learning Route</Text>
        <Link href={{ pathname: "/tasks", params: { name: "Iyanu" } }}>
          Go To Task Page
        </Link>
      </View>

      <View style={{ marginTop: 20 }}>
        <Text>ToDo App</Text>
        <Text>Enter Your Task: </Text>
        <Text>{tasks}</Text>
        <TextInput
          placeholder="Enter your task here...."
          value={task}
          onChangeText={setTask}
        />
        <Button title="AddTask" onPress={handleTask} />
      </View>

      <View style={{ alignItems: "center" }}>
        <Image
          source={require("../assets/images/aaa.jpg")}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text>AdeusiIyanu2050</Text>
        <Text>Computer Engineer</Text>
        <Text>
          Adeusi Iyanu is a Reounced Developer and seasononed developer with
          divers years of experience{" "}
        </Text>
        <Button title="Contact Me" onPress={handleContactMe} />
      </View>

      <View>
        <Text style={styles.heading}>Enter Your Name</Text>
        <Text>{name}</Text>

        <TextInput
          placeholder="Type here...."
          style={styles.input}
          value={name}
          onChangeText={setName}
        />
        <Button title="Submit" onPress={handleSubmit} />
      </View>

      <View>
        <Text style={styles.heading}>Interactive Button Example</Text>
        <TouchableOpacity style={styles.button} onPress={handlePress}>
          <Text style={styles.buttonText}>Press Me</Text>
        </TouchableOpacity>
      </View>

      <View>
        <Image
          resizeMode="contain"
          style={styles.logo}
          source={require("../assets/images/aaa.jpg")}
        />
        <Text style={styles.heading}>Welcome to React Native</Text>
        <Text style={styles.subtext}>
          Let's start Learning how layout work!
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    width: "80%",
    borderColor: "#333",
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,
    backgroundColor: "#fff",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  button: {
    backgroundColor: "#4a90e2",
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 20,
  },
  container: {
    backgroundColor: "#f2f2f2",
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    marginTop: 500
  },
  heading: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
  },

  subtext: {
    fontSize: 18,
    marginTop: 10,
    color: "#555",
  },
});
