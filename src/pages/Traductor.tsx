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
  IonCardTitle 
} from '@ionic/react';
import React, { useState } from 'react';

const Traductor: React.FC = () => {
  const [numero, setNumero] = useState<string>('');
  const [resultadoLetras, setResultadoLetras] = useState<string>('');
  
  const traducirNumeroALetras = (num: number): string => {
    if (num === 0) return 'cero';
    if (num === 1000) return 'mil';

    const unidades = ['','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve'];
    const especiales = ['diez','once','doce','trece','catorce','quince','dieciséis','diecisiete','dieciocho','diecinueve'];
    const decenas = ['','diez','veinte','treinta','cuarenta','cincuenta','sesenta','setenta','ochenta','noventa'];
    const centenas = ['','cien','doscientos','trescientos','cuatrocientos','quinientos','seiscientos','setecientos','ochocientos','novecientos'];

    let letras = '';

    //Centenas
    if (num >= 100) {
        const c = Math.floor(num / 100);
        if (num === 100) {
            return 'cien'; //Especial exacto
        } else {
            letras += centenas[c] + ' ';
        }
        num %= 100; //Nos quedmos con el resto para decenas y unidades
    }

    //Evaluar decenas y unidades
    if (num >= 10 && num < 19) {
        //Especiales del 10 al 19
        letras += especiales[num - 10];
    } else if (num >= 20 && num <= 29) {
        //Del 20 al 29 se forma con "veinti" + unidad
        if (num === 20) letras += "veinte";
        else letras += "veinti" + unidades[num - 20];
    } else {
        //casos del 30 al 99
        const d = Math.floor(num / 10);
        const u = num % 10;

        if (d > 0) {
            letras += decenas[d];
            if (u > 0) letras += ' y ' + unidades[u];
        } else if (u > 0) {
            letras += unidades[u];
        }
    }
    return letras.trim();
  };



    const manejarTraduccion = () => {
        const valorNumerico = parseInt(numero);

        //Validación estricta del rango pedido en la asignacion (1 a 1000)
        if (isNaN(valorNumerico) || valorNumerico < 1 || valorNumerico > 1000) {
            setResultadoLetras('Número fuera del rango permitido (1-1000)');
        } else {
            const textoTraducido = traducirNumeroALetras(valorNumerico);
            //Capitalizamos la primera letra para una mejor presentación
            setResultadoLetras(textoTraducido.charAt(0).toUpperCase() + textoTraducido.slice(1));
        }
    };

    const limpiarCampos = () => {
        setNumero('');
        setResultadoLetras('');
    };


    return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Traductor de Números</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <IonCard>
          <IonCardHeader>
            <IonCardTitle>Conversor a Letras</IonCardTitle>
          </IonCardHeader>

          <IonCardContent>
            <IonItem className="ion-margin-bottom">
              <IonInput
                fill="outline"
                label="Número (1 - 1000)"
                labelPlacement="floating"
                type="number"
                placeholder="Ej. 452"
                value={numero}
                onIonInput={(e) => setNumero(e.detail.value!)}
              />
            </IonItem>

            <div style={{ display: 'flex', gap: '10px' }}>
              <IonButton expand="block" style={{ flex: 1 }} onClick={manejarTraduccion}>
                Traducir
              </IonButton>
              <IonButton expand="block" color="light" style={{ flex: 1 }} onClick={limpiarCampos}>
                Limpiar
              </IonButton>
            </div>
          </IonCardContent>
        </IonCard>

        {/* Muestra el resultado de la traducción */}
        {resultadoLetras && (
          <IonCard color="tertiary">
            <IonCardContent className="ion-text-center">
              <h3 style={{ margin: '0', opacity: 0.8 }}>En letras se escribe:</h3>
              <p style={{ fontSize: '1.4rem', fontWeight: 'bold', marginTop: '10px' }}>
                {resultadoLetras}
              </p>
            </IonCardContent>
          </IonCard>
        )}
      </IonContent>
    </IonPage>
  );
};

export default Traductor;

