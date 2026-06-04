import {
    IonButtons,
    IonContent,
    IonHeader,
    IonMenuButton,
    IonPage,
    IonTitle,
    IonToolbar,
    IonCard,
    IonItem,
    IonButton,
    IonInput,
    IonCardContent,
    IonCardHeader,
    IonCardTitle
} from '@ionic/react';
import React, { useState } from 'react';



const Sumadora: React.FC = () => {
    const [numero1, setNumero1] = useState<string>('');
    const [numero2, setNumero2] = useState<string>('');
    const [resultado, setResultado] = useState<number | null>(null);

    const sumarNumeros = () => {
        const num1 = parseFloat(numero1);
        const num2 = parseFloat(numero2);


        if (!isNaN(num1) && !isNaN(num2)) {
            setResultado(num1 + num2);
        } else {
            setResultado(null);
        }
    };
    
    const limpiarCampos = () => {
        setNumero1('');
        setNumero2('');
        setResultado(null);
    };

    return (
        <IonPage>
            <IonHeader>
                <IonToolbar color="primary">
                    <IonButtons slot="start">
                        <IonMenuButton />
                    </IonButtons>
                    <IonTitle>Sumadora</IonTitle>
                </IonToolbar>
            </IonHeader>

            <IonContent className="ion-padding">
                <IonCard>
                    <IonCardHeader>
                        <IonCardTitle>Calculadora de Suma</IonCardTitle>
                    </IonCardHeader>

                    <IonCardContent>
                        <IonItem  className="ion-margin-bottom">
                            <IonInput
                                fill="outline"
                                label="Primer número"
                                labelPlacement="floating"
                                type="number"
                                placeholder="Ingrese el primer número"
                                value={numero1}
                                onIonChange={e => setNumero1(e.detail.value!)}
                            />
                        </IonItem>

                        <IonItem className="ion-margin-bottom">
                            <IonInput
                                fill="outline"
                                label="Segundo número"
                                labelPlacement="floating"
                                type="number"
                                placeholder="Ingrese el segundo número"
                                value={numero2}
                                onIonChange={e => setNumero2(e.detail.value!)}
                            />
                        </IonItem>

                        <div style={{ display: 'flex', gap: '10px' }}>
                            <IonButton expand="block" style={{ backgroundColor: '#3880ff', color: 'white' }} onClick={sumarNumeros}>
                                Sumar
                            </IonButton>
                            <IonButton expand="block" onClick={limpiarCampos}>
                                Limpiar
                            </IonButton>
                        </div>
                    </IonCardContent>
                </IonCard>

                {resultado !== null && (
                    <IonCard color ="success" >
                        <IonCardContent className="ion-text-center">
                            <p>El resultado de la suma es: {resultado}</p>
                        </IonCardContent>
                    </IonCard>
                )}
            </IonContent>
        </IonPage>
    );
};

export default Sumadora;