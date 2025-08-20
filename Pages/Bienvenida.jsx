import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonMenuButton,
  IonContent,
  IonImg,
  IonFab,
  IonFabButton,
  IonIcon
} from '@ionic/react';
import { add } from 'ionicons/icons';
import MiSegmento from './MiSegmento';

export default function Bienvenida(){
  return(
  <IonPage>
      <IonHeader>
          <IonToolbar>
              <IonButtons slot="start">
              <IonMenuButton/>
              </IonButtons>
              <IonTitle>Bienvenida</IonTitle>
          </IonToolbar>
      </IonHeader>
      <IonContent fullscreen className="ion-padding">
          <IonImg src='/bienvenida.jpg' alt="Bienvenida Sabores Destinos"/>
          <div style={{
              position:'absolute',
              top:'50%',
              left:'50%',
              transform:'translate(-50%,-50%)',
              color:'#fff',
              textAlign:'center',
              background: 'rgba(189, 206, 243, 0.4)',
              padding:'1rem',
              borderRadius:'8px'
          }}>
              <h1>¡Bienvenido a Sabores Destinos!</h1>
              <p>Descubre los sabores y destinos que cuentan historias</p>
          </div>
          <IonFab vertical="bottom" horizontal="end" slot="fixed">
            <IonFabButton onClick={() => alert('¡Explora nuevos sabores!')}>
              <IonIcon icon={add} />
            </IonFabButton>
          </IonFab>

          <MiSegmento />
      </IonContent>
  </IonPage>
  );
}
