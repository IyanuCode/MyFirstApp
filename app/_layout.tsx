import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{headerShown:true, headerStyle:{backgroundColor:"#6200EE"}}}>
      <Stack.Screen name="index" options={{title: "Home"}} />
      <Stack.Screen name="tasks" options={{title: "Tasks"}} />
      <Stack.Screen name="learning-route" options={{title: "Learning Route"}} />
    </Stack>
  );
}
