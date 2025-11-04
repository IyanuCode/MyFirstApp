import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";
import React, { useState } from "react";

export default function LearningCrude() {
  const [myAge, setMyAge] = useState<number>(1);
  const [myName, setMyName] = useState<string>("Iyanu");

  const handleCreatePost = () => {
    fetch("http://10.157.176.194/192.168.0.x:3000/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        myAge,
        myName,
        userId: 1,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("Created", data);
        Alert.alert("Success", "Post created");
      })
      .catch((err) => console.log(err));
  };

  return (
    <View>
      <Text>LearningCrude</Text>
      
      <TextInput
        placeholder="Enter your age"
        value={myAge.toString()}
        onChangeText={(text) => setMyAge(Number(text))}
        style={{ borderWidth: 1, marginBottom: 10 }}
      />

      <TextInput
        placeholder="Enter your name"
        value={myName}
        onChangeText={setMyName}
        style={{ borderWidth: 1, marginBottom: 10 }}
      />

      <Button title="Create Post" onPress={handleCreatePost}/>
    </View>
  );
}

const styles = StyleSheet.create({});
