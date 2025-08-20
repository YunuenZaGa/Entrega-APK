import React, { useState } from "react";
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonItem,
  IonLabel,
  IonInput,
  IonTextarea,
  IonButton,
} from "@ionic/react";

export default function AgregarSabor({ onAdd }) {
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [foto, setFoto] = useState(null);

  const handleFotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setFoto(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    if (!nombre || !descripcion) {
      alert("Por favor completa todos los campos");
      return;
    }
    const nuevoSabor = { nombre, descripcion, foto };
    onAdd(nuevoSabor);
    setNombre("");
    setDescripcion("");
    setFoto(null);
    alert("Sabor agregado ✔️");
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="tertiary">
          <IonTitle>Agregar Sabor</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding" color="light">
        <IonItem>
          <IonLabel position="stacked">Nombre del sabor</IonLabel>
          <IonInput
            value={nombre}
            onIonChange={(e) => setNombre(e.detail.value)}
            placeholder="Ej. Tacos, Sushi..."
          />
        </IonItem>

        <IonItem>
          <IonLabel position="stacked">Descripción</IonLabel>
          <IonTextarea
            value={descripcion}
            onIonChange={(e) => setDescripcion(e.detail.value)}
            placeholder="Describe el sabor"
          />
        </IonItem>

        <IonItem>
          <IonLabel position="stacked">Fotografía</IonLabel>
          <input type="file" accept="image/*" capture="environment" onChange={handleFotoChange} />
        </IonItem>

        {foto && (
          <IonItem>
            <img
              src={foto}
              alt="Preview"
              style={{ width: "100%", marginTop: "10px" }}
            />
          </IonItem>
        )}

        <IonButton expand="block" color="primary" className="ion-margin-top" onClick={handleSubmit}>
          Guardar
        </IonButton>
      </IonContent>
    </IonPage>
  );
}
