import React, { useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";
import { v4 as uuid } from "uuid";
import { saveEvent } from "./storage/eventRepository";

export default function RegisterEventScreen() {
  const [type, setType] = useState<"PAYMENT" | "VISIT" | "REWARD">("VISIT");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");

  const onSave = async () => {
    await saveEvent({
      id:"asaddSFSFA"+Math.random(2),
      createdAt: new Date().toISOString(),
      status: "PENDING",
      payload: {
        type,
        amount: amount ? Number(amount) : undefined,
        note,
      },
    });
  };

  return (
    <>
      <View style={{ padding: 20 }}>
        <View>
          <Text style={styles.title}>Registrar Evento</Text>
        </View>
        <View style={styles.contenedor}>
          <Text style={styles.label}>Evento*</Text>
          <TextInput
            style={styles.input}
            placeholder="Note"
            value={note}
            onChangeText={setNote}
          />
          <Text style={styles.label}>Cantidad*</Text>
          <TextInput
            style={styles.input}
            placeholder="Amount"
            keyboardType="numeric"
            value={amount}
            onChangeText={setAmount}
          />
          <View style={styles.contenedor}>
            <Button title="Guardar offline" onPress={onSave} />
          </View>
        </View>
      </View>
    </>
  );
}
const styles = StyleSheet.create({
  contenedor: {
    marginTop: 20,
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
  },
  label: {
    fontSize: 20,
  },
  input: {
    padding: 8,
    height: 40,
    borderWidth:2,
    borderColor:"black",
    borderStyle:"solid",
    
    borderRadius: 10,
  },
});
