import { 
  IonButtons, 
  IonContent, 
  IonHeader, 
  IonMenuButton, 
  IonPage, 
  IonTitle, 
  IonToolbar, 
  IonItem, 
  IonInput, 
  IonButton, 
  IonCard, 
  IonCardContent, 
  IonCardHeader, 
  IonCardTitle,
  IonList,
  IonLabel
} from '@ionic/react';
import React, { useState } from 'react';

const Multiplicar : React.FC = () => {
    const [numero, setNumero] = useState<string>('');
    //como un array de strings guardamos las filas de la tabla de multiplicar
    const [tabla, setTabla] = useState<string[]>([]);

    const generarTabla = () => {
        const numBase = parseInt(numero);

        if (isNaN(numBase)) {
            setTabla([]);
            return;
        }

        const filas: string[] = [];
        // el requerimiento pide explicitamente que sea hasta el 13
        for (let i = 1; i <= 13; i++) {
            filas.push(`${numBase} x ${i} = ${numBase * i}`);
        }

        setTabla(filas);
    };  

    const limpiarTabla = () => {
        setNumero('');
        setTabla([]);
    };

return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Tabla de Multiplicar</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <IonCard>
          <IonCardHeader>
            <IonCardTitle>Generador de Tablas</IonCardTitle>
          </IonCardHeader>

          <IonCardContent>
            <IonItem className="ion-margin-bottom">
              <IonInput
                fill="outline"
                label="Número base"
                labelPlacement="floating"
                type="number"
                placeholder="Ej. 7"
                value={numero}
                onIonInput={(e) => setNumero(e.detail.value!)}
              />
            </IonItem>

            <div style={{ display: 'flex', gap: '10px' }}>
              <IonButton expand="block" style={{ flex: 1 }} onClick={generarTabla}>
                Generar
              </IonButton>
              <IonButton expand="block" color="light" style={{ flex: 1 }} onClick={limpiarTabla}>
                Limpiar
              </IonButton>
            </div>
          </IonCardContent>
        </IonCard>

        {/* Renderizado condicional de la tabla si tiene elementos */}
        {tabla.length > 0 && (
          <IonCard>
            <IonCardHeader>
              <IonCardTitle className="ion-text-center">Tabla del {numero}</IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
              <IonList lines="inset">
                {tabla.map((fila, index) => (
                  <IonItem key={index} className="ion-text-center">
                    <IonLabel style={{ fontSize: '1.2rem', fontWeight: '500' }}>
                      {fila}
                    </IonLabel>
                  </IonItem>
                ))}
              </IonList>
            </IonCardContent>
          </IonCard>
        )}
      </IonContent>
    </IonPage>
  );
};

export default Multiplicar;