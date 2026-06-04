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
IonAvatar,
IonItem,
IonLabel,
IonIcon,
} from '@ionic/react';
import React from 'react';
import './Home.css'; 

const Home: React.FC = () => {
  return (
    <IonPage>
        <IonHeader>
            <IonToolbar color="primary"> 
                <IonButtons slot="start">
                    <IonMenuButton />
                </IonButtons>
                <IonTitle>Jacc's Menu</IonTitle>
            </IonToolbar>
        </IonHeader>

        <IonContent className="ion-padding">
            <IonCard>
                <div className="avatar-container">
                    <IonAvatar className="foto-perfil">
                        <img src = "public/mi_ft.jpg" alt="Foto de Perfil" />
                    </IonAvatar>
                </div>

                <IonCardContent>
                    <IonItem lines ="none">
                        <IonLabel>
                            <h2><b>Nombre</b>: Jesus Alonzo</h2>
                            <p><b>Matricula</b>: 2023-0258</p>
                        </IonLabel>
                    </IonItem>
                    <IonItem lines="none">
                        <IonLabel>
                            <h2><b>Ocupación</b> Estudiante de Desarrollo de Software</h2>
                            <p><b>Tarea</b> Explorando Ionic</p>
                        </IonLabel>
                    </IonItem>
                    <IonItem lines="none">
                        <IonLabel>
                            <h2><b>Asignatura</b></h2> 
                            <p>Introducción al desarrollo de aplicaciones móviles</p>
                        </IonLabel>
                    </IonItem>
                </IonCardContent>
            </IonCard>
        </IonContent>
    </IonPage>
  );
}

export default Home;

