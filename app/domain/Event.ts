export type EventTipe= "PAYMENT"|"VISIT"|"REWARD"
export type EventStatus= "PENDING"| "SYNCED" | "FAILED"


export interface EventInterface{
    id:string,
    createdAt:string,
    status:EventStatus,
    payload:{
        type:EventTipe,
        amount:number,
        note:string
    }
}