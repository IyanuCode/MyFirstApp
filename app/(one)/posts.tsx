import { FlatList, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'

export default function posts() {
    const [title, setTitle] = useState<Title[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts")
        .then(res => res.json())
        .then(data => setTitle(data))
        .catch(err => setError(err.message))
        .finally(() => setLoading(false));

    })
    interface Title{
        userId:number
        id:number
    }
  return (
    
    <View>
      <Text>posts</Text>
      <FlatList
        data={title}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({item})=>(<Text>{item.userId}</Text>)}
      />
    </View>
  )
}

const styles = StyleSheet.create({})