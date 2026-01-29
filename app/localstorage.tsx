import { SafeAreaView } from "react-native-safe-area-context";
import { Button ,Text, TextInput } from "react-native";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function LocalStorage() {
    const [name, setName] = useState("");
    const [kelas, setKelas] = useState("");
    const [jurusan, setJurusan] = useState("");
    
    async function saveData(){
        await AsyncStorage.setItem("name",name);
        await AsyncStorage.setItem("kelas",kelas);
        await AsyncStorage.setItem("jurusan",jurusan);
    }

    async function deleteData () {
        await AsyncStorage.removeItem("name");
        await AsyncStorage.removeItem("kelas");
        await AsyncStorage.removeItem("jurusan");
    }

    async function getData (){
        const storedName = await AsyncStorage.getItem("name");
        if (storedName){
            setName (storedName);
        }
        const storedKelas = await AsyncStorage.getItem("kelas");
        if (storedKelas){
            setKelas (storedKelas);
        }
        const storedJurusan = await AsyncStorage.getItem("jurusan");
        if (storedJurusan){
            setJurusan (storedJurusan);
        }
    }

    useEffect (()=> {
        getData();
    }, []);

    return (
        <SafeAreaView>
            <Text>Nama : {name}</Text>
            <Text>Kelas : {kelas}</Text>
            <Text>Jurusan : {jurusan}</Text>
            <TextInput placeholder="Masukan Nama" onChangeText={setName}/>
            <TextInput placeholder="Masukan Kelas" onChangeText={setKelas}/>
            <TextInput placeholder="Masukan Jurusan" onChangeText={setJurusan}/>

        <Button title="Simpan Data" onPress={saveData}/>
        <Button title="Hapus Data" onPress={deleteData}/>
        <Button title="Ambil Data" onPress={getData}/>
        </SafeAreaView>
    );
}