import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";
import React, { useCallback, useEffect, useState } from "react";
import { useFocusEffect, useLocalSearchParams } from "expo-router";

export default function UpdatePage() {
  const { id } = useLocalSearchParams();

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

useFocusEffect(
    useCallback(()=>{
        fetch(`http://10.157.176.194/192.168.0.x:3000/posts/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setTitle(data.title);
        setBody(data.body);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
    }, [id])
)

  const handleUpdate =()=>{
    fetch(`http://10.157.176.194/192.168.0.x:3000/posts/${id}`, {
        method: "PUT",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({title, body, userId:id})
    })
    .then(res =>res.json())
    .then(data =>{
        console.log("Updated", data)
        Alert.alert("Updated Sucessfully")
    })
  }
  return (
    <View>
      <Text>Updating Title with id:{id}</Text>
      <TextInput
        placeholder="Enter the Title to update"
        value={title}
        onChangeText={setTitle}
      />
      <TextInput
        placeholder="Enter the Body to update"
        multiline={true}
        numberOfLines={3}
        value={body}
        onChangeText={setBody}
      />

      <Button title="Submit Update" onPress={handleUpdate}/>

    </View>
  );
}

const styles = StyleSheet.create({});
