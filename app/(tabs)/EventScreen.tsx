import React, { useEffect, useState } from 'react'
import { View, Text, Button, FlatList, StyleSheet, ScrollView, Alert } from 'react-native'
import NetInfo from '@react-native-community/netinfo'
import { syncPendingEvetns } from '../domain/SyncEvent'
import { EventInterface } from '../domain/Event'
import { getEvents } from '../storage/eventRepository'
export default function EventsScreen(){
  const [events, setEvents] = useState<EventInterface[]>([])

  const load = async () => {
    setEvents(await getEvents())
    console.log(events)
  }

  useEffect(() => {
    load()
  }, [])
  const onPressSing=async()=>{
    const state=await NetInfo.fetch()
    if(!state.isConnected){
      Alert.alert("Sin conexion a internet","Los eventos se sincronizarán automáticamente cuando vuelva la conexión.'")
      return
    }    
    await syncPendingEvetns()
  }
  return (
    <>
   <ScrollView>
     <View>
      <View>
      <View style={{marginTop:30}}>
        <Button title="Sync" onPress={async () => {
        await onPressSing()
        load()
      }} />
      </View>

      <FlatList style={{padding:20}}
        data={events}
        keyExtractor={e => e.id}
        renderItem={({ item }) => (
         <View style={styles.contenedor}>
          <Text>ID: {item.id}</Text>
          <View>
            <Text>Nota: {item.payload.note}</Text>
            <Text>Cantidad: {item.payload.amount}</Text>
            <Text>Tipo: {item.payload.type}</Text>
          </View>          
          <View>
            <Text>Estado {item.status}</Text>
          </View>
          <View>
            <Text>Fecha Creada: {item.createdAt?new Date(item.createdAt).toLocaleTimeString():""}</Text>
          </View>
         </View>
        )}
      />
    </View>      
    </View>
   </ScrollView>
    
    </>
  )
}
const styles=StyleSheet.create({
  contenedor:{
    marginTop:10,
    padding:10,
    marginBottom:10,
    display:"flex",
    border:"2px solid purple",
    borderRadius:10,
  }
})
