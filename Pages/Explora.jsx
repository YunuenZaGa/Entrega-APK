import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonMenuButton,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonImg
} from '@ionic/react';

export default function Explora() {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Explora</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <h2>Sabores del Mundo</h2>

        <IonCard>
          <IonImg src="/tacos.jpg" alt="Tacos" />
          <IonCardHeader>
            <IonCardTitle>Tacos Mexicanos</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            Deliciosos tacos con tortillas de maíz y guisos variados.
          </IonCardContent>
        </IonCard>

        <IonCard>
          <IonImg src="/pizza.jpg" alt="Pizza" />
          <IonCardHeader>
            <IonCardTitle>Pizza Italiana</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            Masa crujiente con salsa de tomate, queso y toppings frescos.
          </IonCardContent>
        </IonCard>

        <IonCard>
          <IonImg src="/sushi.jpg" alt="Sushi" />
          <IonCardHeader>
            <IonCardTitle>Sushi Japonés</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            Arroz sazonado con pescado fresco y algas.
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  );
}
