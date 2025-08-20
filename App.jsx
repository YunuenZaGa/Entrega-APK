import React, { useState, useEffect } from 'react';
import {
  IonApp,
  IonSplitPane,
  IonMenu,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonRouterOutlet,
  setupIonicReact,
} from '@ionic/react';
import { Routes, Route, Navigate } from 'react-router-dom';

import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

import Tabs from './pages/Tabs';
import Contacto from './pages/Contacto';
import AgregarSabor from './pages/AgregarSabor';
import ListaSabores from './pages/ListaSabores';
import AgregarDestino from './pages/AgregarDestino';
import ListaDestinos from './pages/ListaDestinos';
import Favoritos from './pages/Favoritos';

setupIonicReact();

export default function App() {
  // Basicamente lo que pasaba es que al cargar todo lo demas, convertia lo guardado en destinos como nullo
  // y por eso no aparecia nada en lsta lugares, se supone que con hydrated, "rehidratas" los datos, y ya
  // aparecen como deberian.
  const [sabores, setSabores] = useState([]);
  const [destinos, setDestinos] = useState([]);
  const [favoritos, setFavoritos] = useState([]);
  const [hydrated, setHydrated] = useState(false);

  // Cargar datos desde localStorage al inicio
  useEffect(() => {
    const saboresGuardados = localStorage.getItem('sabores');
    const destinosGuardados = localStorage.getItem('destinos');
    const favoritosGuardados = localStorage.getItem('favoritos');

    if (saboresGuardados) setSabores(JSON.parse(saboresGuardados));
    if (destinosGuardados) setDestinos(JSON.parse(destinosGuardados));
    if (favoritosGuardados) setFavoritos(JSON.parse(favoritosGuardados));

    setHydrated(true);
  }, []);

  // Guardar cuando cambian (solo si ya hidrataste)
  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem('sabores', JSON.stringify(sabores));
    console.log('SAVE sabores ->', sabores);
  }, [sabores, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem('destinos', JSON.stringify(destinos));
    console.log('SAVE destinos ->', destinos);
  }, [destinos, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem('favoritos', JSON.stringify(favoritos));
    console.log('SAVE favoritos ->', favoritos);
  }, [favoritos, hydrated]);

  // Usa actualización funcional para evitar cierres obsoletos
  const agregarDestino = (nuevo) => setDestinos(prev => [...prev, nuevo]);
  const eliminarDestino = (index) => setDestinos(prev => prev.filter((_, i) => i !== index));
  const agregarSabor = (nuevo) => setSabores(prev => [...prev, nuevo]);
  const eliminarSabor = (index) => setSabores(prev => prev.filter((_, i) => i !== index));
  const toggleFavorito = (item, tipo) => {
    setFavoritos(prev => {
      const existe = prev.some(f => f.nombre === item.nombre && f.tipo === tipo);
      return existe
        ? prev.filter(f => !(f.nombre === item.nombre && f.tipo === tipo))
        : [...prev, { ...item, tipo }];
    });
  };

  return (
    <IonApp>
      <IonSplitPane contentId="main-content">
        {/* Menú lateral */}
        <IonMenu contentId="main-content">
          <IonHeader>
            <IonToolbar>
              <IonTitle>Sabores Destinos</IonTitle>
            </IonToolbar>
          </IonHeader>
          <IonContent>
            <IonList>
              <IonItem routerLink="/tabs/bienvenida" routerDirection="none">Inicio</IonItem>
              <IonItem routerLink="/contacto" routerDirection="none">Contacto</IonItem>
              <IonItem routerLink="/agregar-destino" routerDirection="none">Agregar Destino</IonItem>
              <IonItem routerLink="/agregar-sabor" routerDirection="none">Agregar Gastronomía</IonItem>
              <IonItem routerLink="/lista-destinos" routerDirection="none">Lista de Destinos</IonItem>
              <IonItem routerLink="/lista-sabores" routerDirection="none">Lista Gastronómica</IonItem>
              <IonItem routerLink="/favoritos" routerDirection="none">Favoritos</IonItem>
            </IonList>
          </IonContent>
        </IonMenu>

        {/* Rutas */}
        <IonRouterOutlet id="main-content">
          <Routes>
            <Route path="/" element={<Navigate to="/tabs/bienvenida" />} />
            <Route path="/tabs/*" element={<Tabs />} />
            <Route path="/contacto" element={<Contacto />} />

            <Route path="/agregar-destino" element={<AgregarDestino onAdd={agregarDestino} />} />
          <Route
            path="/lista-destinos"
            element={
              <ListaDestinos
                destinos={destinos}
                onDelete={eliminarDestino}
                favoritos={favoritos}
                onToggleFavorito={toggleFavorito}
              />
            }
          />

            <Route path="/agregar-sabor" element={<AgregarSabor onAdd={agregarSabor} />} />
            <Route path="/lista-sabores" element={
              <ListaSabores
                sabores={sabores}
                onDelete={eliminarSabor}
                favoritos={favoritos}
                onToggleFavorito={toggleFavorito}
              />
            } />

            <Route path="/favoritos" element={<Favoritos favoritos={favoritos} onToggleFavorito={toggleFavorito} />} />
            <Route path="*" element={<Navigate to="/tabs/bienvenida" />} />
          </Routes>
        </IonRouterOutlet>
      </IonSplitPane>
    </IonApp>
  );
}
