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
  IonButton,
  IonThumbnail,
  IonImg
} from "@ionic/react";

export default function ListaSabores({ sabores, onDelete, onToggleFavorito, favoritos }) {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Lista Gastronómica</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        {sabores.length === 0 ? (
          <p>No hay sabores guardados todavía.</p>
        ) : (
          <IonList>
            {sabores.map((sabor, index) => {
              const esFavorito = favoritos?.some(
                (f) => f.nombre === sabor.nombre && f.tipo === "sabor"
              );

              return (
                <IonItem key={index}>
                  {/* Imagen si existe */}
                  {sabor.imagen && (
                    <IonThumbnail slot="start">
                      <IonImg src={sabor.imagen} alt={sabor.nombre} />
                    </IonThumbnail>
                  )}

                  <IonLabel>
                    <h2>{sabor.nombre}</h2>
                    <p>{sabor.descripcion}</p>
                  </IonLabel>

                  <IonButton color="danger" onClick={() => onDelete(index)}>
                    Eliminar
                  </IonButton>

                  <IonButton
                    color={esFavorito ? "warning" : "medium"}
                    onClick={() => onToggleFavorito(sabor, "sabor")}
                  >
                    {esFavorito ? "★" : "☆"}
                  </IonButton>
                </IonItem>
              );
            })}
          </IonList>
        )}
      </IonContent>
    </IonPage>
  );
}
