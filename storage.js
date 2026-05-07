import react from "react";
import { View, Text } from "react-native";
import asyncStorage from "@react-native-async-storage/async-storage";
import { useState } from "react";


export default function Storage() {
    const [name, setName] = useState("");
    const [age, setAge] = useState("");

    async function storData() {

        await asyncStorage.setItem("name", "Issouf");
        await asyncStorage.setItem("age", "22");

    }
    storData();

    async function getData() {
        const name = await asyncStorage.getItem("name");
        const age = await asyncStorage.getItem("age");
        setName(name);
        setAge(age);
    }
    getData();
    return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
            <Text>Storage Screen</Text>
            <Text>Nom : {name}</Text>
            <Text>Âge : {age}</Text>
        </View>
    );
}