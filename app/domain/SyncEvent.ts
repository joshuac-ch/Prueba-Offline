import { getEvents,updateEvent } from "../storage/eventRepository";
import { isOnline } from "../utils/network";
import { EventInterface } from "./Event";

const server=new Set<string>()

const sentToserver=async(event:EventInterface)=>{
    await new Promise(res=>setTimeout(res,500))
    server.add(event.id)
    return {ok:true}
}

export const syncPendingEvetns=async()=>{
    const online=isOnline()
    if(!online){
        console.log("Sin conexion a internet")
        return
    }
    const events=await getEvents()
    for(const event of events.filter(e=>e.status!=='SYNCED')){
        //intentar reenviarlo
        try{
            await sentToserver(event)
            await updateEvent({...event,status:'SYNCED'})
        }catch(err){
            console.log("Sync error",err)
            await updateEvent({...event,status:"FAILED"})
        }
    }
}
