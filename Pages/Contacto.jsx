import React, { useState } from "react";
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonItem,
  IonLabel,
  IonSelect,
  IonSelectOption,
  IonTextarea,
  IonButton,
} from "@ionic/react";

export default function Contacto() {
  const [tipo, setTipo] = useState("");
  const [mensaje, setMensaje] = useState("");

  const handleSubmit = () => {
    if (!tipo || !mensaje) {
      alert("Completa todos los campos");
      return;
    }
    alert(`Gracias por tu mensaje sobre ${tipo} 🌸`);
    setTipo("");
    setMensaje("");
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="secondary">
          <IonTitle>Contacto</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding" color="light">
        <IonItem>
          <IonLabel position="stacked">Elige tu interés</IonLabel>
          <IonSelect
            value={tipo}
            placeholder="Selecciona"
            onIonChange={(e) => setTipo(e.detail.value)}
          >
            <IonSelectOption value="Destino">Destino</IonSelectOption>
            <IonSelectOption value="Gastronomía">Gastronomía</IonSelectOption>
          </IonSelect>
        </IonItem>

        <IonItem>
          <IonLabel position="stacked">Mensaje</IonLabel>
          <IonTextarea
            value={mensaje}
            onIonChange={(e) => setMensaje(e.detail.value)}
            placeholder="Escribe tu mensaje"
          />
        </IonItem>

        <IonButton
          expand="block"
          color="tertiary"
          className="ion-margin-top"
          onClick={handleSubmit}
        >
          Enviar
        </IonButton>
      </IonContent>
    </IonPage>
  );
}
