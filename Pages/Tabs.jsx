import React from "react";
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
} from "@ionic/react";

export default function Tabs() {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="secondary">
          <IonTitle>Sabores & Destinos 🌸</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding" fullscreen>
        <div style={{ textAlign: "center" }}>
          <h2>✨ Bienvenido a Sabores Destinos ✨</h2>
          <p>
            Explora destinos maravillosos y sabores únicos alrededor del mundo.  
            Usa el menú lateral para navegar entre destinos, gastronomía y más.
          </p>

          {/* Imagen de bienvenida */}
          <img
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
            alt="Paisaje de bienvenida"
            style={{
              width: "100%",
              maxWidth: "500px",
              borderRadius: "20px",
              marginTop: "20px",
              boxShadow: "0px 4px 12px rgba(0,0,0,0.15)",
            }}
          />
        </div>
      </IonContent>
    </IonPage>
  );
}
