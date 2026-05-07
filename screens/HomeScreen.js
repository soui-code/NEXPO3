import { useState } from 'react';
import { View, Text, Button, TextInput } from "react-native";
import axios from 'axios';
import { getUsers, addUser } from "../services/api";

const API = "http://192.168.100.10:3000";

export default function HomeScreen() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");

  const getUsers = async () => {
    try {
      const res = await axios.get(`${API}/users`);
      setUsers(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const addUser = async () => {
    try {
      await axios.post(`${API}/users`, {
        name: name,
        age: 22
      });
      getUsers();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <View style={{ marginTop: 50 }}>
      <TextInput
        placeholder="Entrer un nom"
        value={name}
        onChangeText={setName}
        style={{ borderWidth: 1, margin: 10 }}
      />

      <Button title="Ajouter" onPress={addUser} />
      <Button title="Charger" onPress={getUsers} />

      {users.map((user, index) => (
        <Text key={index}>{user.name}</Text>
      ))}
    </View>
  );
}