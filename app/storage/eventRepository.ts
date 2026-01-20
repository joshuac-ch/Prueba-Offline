import AsyncStorage from "@react-native-async-storage/async-storage"
import { EventInterface } from "../domain/Event"

const KEY='EVENTS'

export const getEvents=async():Promise<EventInterface[]>=>{
    const data=await AsyncStorage.getItem(KEY)
    return data? JSON.parse(data):[]
}

export const saveEvent=async(event:EventInterface)=>{
    const events=await getEvents()
    await AsyncStorage.setItem(KEY,JSON.stringify([event,...events]))
}

export const updateEvent=async(update:EventInterface)=>{
    const events=await getEvents()
    const newEvents=events.map((e)=>e.id===update.id?update:e)
    await AsyncStorage.setItem(KEY,JSON.stringify(newEvents))
}