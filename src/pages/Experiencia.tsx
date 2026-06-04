import { 
  IonButtons, 
  IonContent, 
  IonHeader, 
  IonMenuButton, 
  IonPage, 
  IonTitle, 
  IonToolbar, 
  IonCard, 
  IonCardContent, 
  IonCardHeader, 
  IonCardTitle 
} from '@ionic/react';
import React from 'react';
import './Experiencia.css'; // Crearemos este CSS para que el video sea responsive

const Experiencia: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Experiencia Personal</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <IonCard>
          <IonCardHeader>
            <IonCardTitle>Video Explicativo</IonCardTitle>
          </IonCardHeader>

          <IonCardContent>
            <p style={{ marginBottom: '15px' }}>
              En este video comparto mi experiencia desarrollando esta aplicación móvil con Ionic y React, la lógica del traductor de números y el manejo de los estados.
            </p>

            {}
            <div className="video-responsive">
              <iframe
                src="https://youtube.com/embed/GNx_Y3uXinU" // 
                title="Experiencia Personal"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            </div>
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  );
};

export default Experiencia;