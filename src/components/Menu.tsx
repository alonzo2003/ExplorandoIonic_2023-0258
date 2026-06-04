import {
  IonContent,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonListHeader,
  IonMenu,
  IonMenuToggle,
  IonNote,
} from '@ionic/react';
import { useLocation } from 'react-router-dom';
import { 
homeOutline,
homeSharp,
home,
addCircleOutline,
addCircleSharp,
addCircle,
textOutline,
textSharp,
gridOutline,
gridSharp,
videocamOutline,
videocamSharp,
} from 'ionicons/icons';
import './Menu.css';

interface Page {
  title: string;
  url: string;
  iosIcon: string;
  mdIcon: string;
}

const appPages: Page[] = [
  {
    title: 'Main',
    url: '/page/Home',
    iosIcon: homeOutline,
    mdIcon: homeSharp
  },

  { title: 'Sumadora',
    url: '/page/Sumadora', 
    iosIcon: addCircleOutline,
    mdIcon: addCircleSharp },

  { title: 'De numeros a letras',
    url: '/page/Cambio', 
    iosIcon: textOutline,
    mdIcon: textSharp },

  { title: 'Tabla de multiplicar',
    url: '/page/Multiplicar', 
    iosIcon: gridOutline,
    mdIcon: gridSharp },
  
  { title: 'Experiencia personal',
    url: '/page/Experiencia', 
    iosIcon: videocamOutline,
    mdIcon: videocamSharp }

];

const Menu: React.FC = () => {
  const location = useLocation();

  return (
    <IonMenu contentId="main" type="overlay">
      <IonContent>
        <IonList id="inbox-list">
          <IonListHeader>Menú</IonListHeader>
          <IonNote>2023-0258</IonNote>

          {appPages.map((appPage, index) => {
            return (
              <IonMenuToggle key={index} autoHide={false}>
                <IonItem
                  className={location.pathname === appPage.url ? 'selected' : ''}
                  routerLink={appPage.url}
                  routerDirection="none"
                  lines="none"
                  detail={false}
                >
                  <IonIcon aria-hidden="true" slot="start" ios={appPage.iosIcon} md={appPage.mdIcon} />
                  <IonLabel>{appPage.title}</IonLabel>
                </IonItem>
              </IonMenuToggle>
            );
          })}
        </IonList>
      </IonContent>
    </IonMenu>
  );
};

export default Menu;