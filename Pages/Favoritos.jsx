import React from "react";
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonImg,
  IonButton,
  IonIcon,
} from "@ionic/react";
import { star } from "ionicons/icons";

export default function Favoritos({ favoritos, onToggleFavorito }) {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="tertiary">
          <IonTitle>Favoritos</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding" color="light">
        {favoritos.length === 0 ? (
          <p>No hay favoritos todavía.</p>
        ) : (
          <IonList>
            {favoritos.map((fav, index) => (
              <IonItem key={index}>
                {fav.foto && (
                  <IonImg
                    src={fav.foto}
                    alt={fav.nombre}
                    style={{ width: "80px", height: "80px", objectFit: "cover", marginRight: "10px" }}
                  />
                )}
                <IonLabel>
                  <h2>{fav.nombre}</h2>
                  <p>{fav.descripcion}</p>
                </IonLabel>
                <IonButton fill="clear" onClick={() => onToggleFavorito(fav, fav.tipo)}>
                  <IonIcon icon={star} />
                </IonButton>
              </IonItem>
            ))}
          </IonList>
        )}
      </IonContent>
    </IonPage>
  );
}
