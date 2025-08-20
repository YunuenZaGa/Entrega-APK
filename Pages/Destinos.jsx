import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonAccordionGroup,
  IonAccordion,
  IonItem,
  IonLabel
} from '@ionic/react';

export default function Destinos() {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Destinos Gastronómicos</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <IonAccordionGroup>
          <IonAccordion value="mexico">
            <IonItem slot="header">
              <IonLabel>México</IonLabel>
            </IonItem>
            <div className="ion-padding" slot="content">
              Los tacos y el mole son íconos de la gastronomía mexicana.
            </div>
          </IonAccordion>

          <IonAccordion value="italia">
            <IonItem slot="header">
              <IonLabel>Italia</IonLabel>
            </IonItem>
            <div className="ion-padding" slot="content">
              La pizza y la pasta conquistan paladares en todo el mundo.
            </div>
          </IonAccordion>

          <IonAccordion value="japon">
            <IonItem slot="header">
              <IonLabel>Japón</IonLabel>
            </IonItem>
            <div className="ion-padding" slot="content">
              El sushi y el ramen representan tradición y modernidad.
            </div>
          </IonAccordion>
        </IonAccordionGroup>
      </IonContent>
    </IonPage>
  );
}
