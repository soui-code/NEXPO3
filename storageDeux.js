import react from "react";
import { View, Text, Button } from "react-native";
import asyncStorage from "@react-native-async-storage/async-storage";
import { useState } from "react";
import { useNavigation} from "@react-navigation/native";


export default function StorageDeux() {
    const navigation = useNavigation();
    const [domaine, setDomaine] = useState(null);
    const [langage, setLangage] = useState(null);
    async function storeData() {
        await asyncStorage.setItem("Domaine", "Informatique");
        await asyncStorage.setItem("Langage", "JavaScript");
    }
    storeData();

    async function getData() {
        const domaine = await asyncStorage.getItem("Domaine");
        const langage = await asyncStorage.getItem("Langage");
        setDomaine(domaine);
        setLangage(langage);
    }
    getData();

    return (
        <View style={{  marginTop: 50, justifyContent: "center"}}>
            <Text>StorageDeux Screen</Text>
            <Text>Domaine : {domaine}</Text>
            <Text>Langage : {langage}</Text>
            <Button 
             title="aller vers storage"
             onPress={()=>{
                navigation.navigate('Storage')
             }}
            />
            <Button 
             title="aller vers home"
             onPress={()=>{
                navigation.navigate('Home')
             }}
            />
        </View>
    );
}