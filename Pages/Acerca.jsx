import { IonPage, IonHeader, IonToolbar, IonTitle, IonButtons, IonMenuButton, IonContent } from '@ionic/react';

export default function Acerca() {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton /> 
          </IonButtons>
          <IonTitle>Acerca de Sabores Destinos</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <p>Sabores Destinos es una app para explorar la gastronomía del mundo y descubrir cómo cada platillo conecta con su cultura y tradiciones.</p>
      </IonContent>
    </IonPage>
  );
}
