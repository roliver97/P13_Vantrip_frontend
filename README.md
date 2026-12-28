# 🚐 Vantrip - Alquiler de Campers (Frontend React)

## Proyecto Final Full Stack - Proyecto 13 - RTC

> 🚀 **Deploy en vivo:** [https://vantrip-app.vercel.app/](https://vantrip-app.vercel.app/)

> ⚠️ **Nota:** Este repositorio contiene únicamente el código del **Frontend**. La API está en el [Repositorio del Backend](https://github.com/roliver97/P13_Vantrip_backend).

Vantrip es una plataforma de alquiler de campers entre particulares en España, construida con **React** y **Vite**. Permite buscar, reservar y publicar campers.

## 🎯 El sentido del proyecto

**El problema:** una camper pasa gran parte del año parada, mientras otras personas quieren viajar en una sin tener que comprarla.

**El público:** viajeros que buscan una escapada flexible y propietarios que quieren sacar partido a su vehículo.

**La solución:** un único lugar donde buscar por zona y fechas, ver el precio desglosado antes de reservar y gestionar los vehículos publicados. Las campers nuevas pasan por la revisión de un administrador y las reservas quedan pendientes de confirmación.

## 🚀 Tecnologías utilizadas

- **React & Vite** - Interfaz de usuario y entorno de desarrollo.
- **React Router Dom** - Enrutamiento y rutas protegidas.
- **Styled Components & CSS Variables** - Estilos por componente, variables globales y diseño Responsive.
- **i18next & react-i18next** - Interfaz en castellano e inglés.
- **Leaflet & React Leaflet** - Mapas interactivos con las campers.
- **React Date Range & date-fns** - Calendario de selección de fechas.
- **APIs externas:** OpenStreetMap (mapas), Photon (autocompletado de poblaciones) y Frankfurter (cambio de divisa).

## 📂 Estructura del Proyecto

```text
📦 P13_Vantrip_frontend
┣ 📂 public           # Logos y favicon
┣ 📂 src
┃ ┣ 📂 assets         # Iconos e imágenes
┃ ┣ 📂 components     # layout, modals, routing y ui (componentes reutilizables)
┃ ┣ 📂 config         # Configuración de idiomas (i18n.js)
┃ ┣ 📂 context        # Estado global (Auth, Overlay)
┃ ┣ 📂 hooks          # Custom hooks (useFetch, useAuthContext...)
┃ ┣ 📂 locales        # Traducciones (es.json, en.json)
┃ ┣ 📂 pages          # Vistas principales
┃ ┣ 📂 services       # Peticiones a la API
┃ ┣ 📂 styles         # Variables globales y estilos compartidos
┃ ┣ 📂 utils          # Precios, fechas y otras utilidades
┃ ┣ 📜 App.jsx        # Definición de rutas
┃ ┗ 📜 main.jsx       # Punto de entrada y providers
┣ 📜 index.html
┣ 📜 package.json
┗ 📜 vite.config.js
```

## 🛠️ Instalación y Configuración

1.  **Clonar el repositorio:**

    ```bash
    git clone https://github.com/roliver97/P13_Vantrip_frontend.git
    cd P13_Vantrip_frontend
    ```

2.  **Instalar dependencias:**

    ```bash
    npm install
    ```

3.  **Configurar variables de entorno:**
    Crea un archivo `.env` en la raíz:

    ```bash
    VITE_API_URL=http://localhost:3000/api/v1
    ```

4.  **Arrancar el entorno de desarrollo:**

    ```bash
    npm run dev
    ```

## 🧩 Arquitectura de React

- **Context API:** `AuthProvider` gestiona la sesión y los favoritos; `OverlayProvider` controla los modales; `CamperProvider` comparte el estado de la reserva entre sus pasos.
- **Custom Hooks:** `useFetch` centraliza los estados de carga y error.
- **Hooks avanzados:** `useMemo` para filtrados y cálculos, `useCallback` para funciones estables y `useRef` para acceder al DOM y guardar valores entre renders.
- **Componentes reutilizables:** por ejemplo, `ManageResourceStatus` sirve para moderar tanto campers como reservas.

## 🔐 UX y Funcionalidades

- **Visitantes:** buscar campers por texto y fechas, ver detalles, mapa y perfiles.
- **Usuarios registrados:** reservar en pasos (fechas, datos y resumen), guardar favoritos, ver y cancelar reservas, publicar y editar campers con fotos y precios por temporada.
- **Administradores:** aprobar o rechazar campers y reservas.
- **Preferencias:** idioma y divisa.

## 📡 Integración con la API

La sesión usa un JWT guardado en `localStorage`, que se envía en las peticiones protegidas. Las imágenes se suben con `FormData`.

---

Autor: Roman Oliver Gil
