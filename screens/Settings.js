 import React from 'react'
 import {Text,View} from 'react-native'
 import {Avatar,Title,Subheading,Button} from "react-native-paper"
 // import firebase from 'firebase/app'
 import { getAuth, signOut } from 'firebase/auth'; 


 const Settings=()=>{

  const auth = getAuth(); 
  
  return (
   <View style={{ flex:1,alignItems:"center", backgroundColor:"pink", gap:6}}>
    <Avatar.Text label="UN" style={{marginTop:30}}/>
    <Title>User Name</Title>
    <Subheading>user@name.com</Subheading>
    <Button onPress={() => signOut(auth)} >Sign Out</Button>
   </View>
  )
 }

 export default Settings;