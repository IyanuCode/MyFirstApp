import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { View, Text, FlatList, Button, TextInput } from "react-native";

export default function LearningRoute() {
  const [posts, setPost] = useState<Post[]>([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  interface Post {
    id: number,
    title: String
  }

  useEffect(()=>{
    fetch(`http://10.157.176.194/192.168.0.x:3000/posts?_limit=10&_page=${page}`)
    .then(res=>res.json())
    .then(data =>setPost(prev => [...prev, ...data]))
    .catch(err => setError(err.message))
    .finally(() => setLoading(false));
  }, [page]);

  const filteredPost = posts.filter((p) => p.title.toLowerCase().includes(search.toLowerCase()))
  const loadMore = () => {setPage(prev => prev + 1)}
  return (
    <View>
      <Text>learning route</Text>
      <Text>Posts loaded: {posts.length}</Text>
      <Text>page:{page}</Text>

      <TextInput
        placeholder="Search Posts........."
        value = {search}
        onChangeText={setSearch}
        style={{backgroundColor:"rgba(116, 172, 134, 1)", padding:8, borderWidth:1, marginBottom:10}}
      />


      <FlatList
        data={filteredPost}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({item}) => (
          <Link href={{
            pathname:"/edit/[id]",
            params: {id:item.id}
          }} style={{margin:10}}>{item.title}</Link>
        )}
        onEndReached={loadMore}
        onEndReachedThreshold={0.4}
      />
      <View style={{flexDirection:"row", gap:20, marginTop:20, backgroundColor:"#4a90e2"}}>
        <Button title="Prev" onPress={()=>setPage(page-1)} disabled = {page ===1}/>
        <Button title="Next" onPress={()=>setPage(page + 1)}/>
      </View>
    </View>
  );
}
