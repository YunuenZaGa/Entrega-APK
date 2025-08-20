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

export default function ListaDestinos({ destinos, onDelete, onToggleFavorito, favoritos }) {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Lista de Destinos</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        {destinos.length === 0 ? (
          <p>No hay destinos guardados todavía.</p>
        ) : (
          <IonList>
            {destinos.map((destino, index) => {
              const esFavorito = favoritos?.some(
                (f) => f.nombre === destino.nombre && f.tipo === "destino"
              );

              return (
                <IonItem key={index}>
                  {/* Imagen si existe */}
                  {destino.foto && (
                    <IonThumbnail slot="start">
                      <IonImg src={destino.foto} alt={destino.nombre} />
                    </IonThumbnail>
                  )}

                  <IonLabel>
                    <h2>{destino.nombre}</h2>
                    <p>{destino.descripcion}</p>
                  </IonLabel>

                  <IonButton color="danger" onClick={() => onDelete(index)}>
                    Eliminar
                  </IonButton>

                  <IonButton
                    color={esFavorito ? "warning" : "medium"}
                    onClick={() => onToggleFavorito(destino, "destino")}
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
