import React, { useEffect } from 'react' // 1. useEffect buraya eklendi
import { Text } from 'react-native'
import { NavigationContainer, useNavigation } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import ChatList from './screens/ChatList'
import Settings from './screens/Settings'
import Chat from './screens/Chat'
import SignIn from './screens/SignIn'
import SignUp from './screens/SignUp'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { Ionicons } from '@expo/vector-icons'
import { Provider } from 'react-native-paper'

// 2. Firebase v9+ Modüler Yapı İmportları Düzeltildi
import { initializeApp } from 'firebase/app'
import { getAuth, onAuthStateChanged } from 'firebase/auth'

const firebaseConfig = {

};

// 3. Firebase uygulaması modern yöntemle başlatıldı
const app = initializeApp(firebaseConfig)
const auth = getAuth(app) // Auth servisi değişkene atandı

const Stack = createNativeStackNavigator()
const Tabs = createBottomTabNavigator()

const TabsNavigator = () => {
  const navigation = useNavigation()

  useEffect(() => {
   
    onAuthStateChanged(auth, (user) => {
      if (!user) {
        navigation.navigate('SignUp')
      }
    })

   
  }, [])

  return (
    <Tabs.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          return (
            <Ionicons 
              name={route.name === 'ChatList' ? "chatbubbles" : "settings"}
              color={color}
              size={size}
            />
          );
        }
      })}
    >
      <Tabs.Screen name="ChatList" component={ChatList} />
      <Tabs.Screen name="Settings" component={Settings} />
    </Tabs.Navigator>
  )
}

const App = () => {
  return (
    <NavigationContainer>
      <Provider>
        <Stack.Navigator>
          <Stack.Screen name="Main" component={TabsNavigator} options={{ headerShown: false }} />
          <Stack.Screen name="Chat" component={Chat} />
          <Stack.Screen name="SignUp" component={SignUp} options={{ presentation: 'fullScreenModal' }} />
          <Stack.Screen name="SignIn" component={SignIn} options={{ presentation: 'fullScreenModal' }} />
        </Stack.Navigator>
      </Provider>
    </NavigationContainer>
  )
}

export default App;
