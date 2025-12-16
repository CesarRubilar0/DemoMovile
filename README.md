# Marcial Mobile (Ionic + Angular)

Gestion de alumnos de Muay Thai con CRUD conectado a Spring Boot, Camara y Geolocalizacion via Capacitor, y autenticacion con token almacenado en Preferences.

## Requisitos
- Node 18+
- Ionic CLI
- Android Studio (para pruebas nativas)

## Instalacion
```bash
npm install
npm install @capacitor/camera @capacitor/geolocation @capacitor/preferences
npx cap sync
```

## Desarrollo
```bash
ionic serve
```

## Android
```bash
ionic build
ionic cap add android
ionic cap sync android
ionic cap open android
```

## Backend
Configura `src/environments/environment.ts` con `apiBaseUrl` apuntando a tu Spring Boot (por defecto `http://localhost:8080/api`).

## Funcionalidades
- CRUD de alumnos: crear/editar/eliminar/listar
- Camara: captura foto de perfil y se envia en base64
- Geolocalizacion: obtiene latitud/longitud y permite abrir Google Maps
- Auth: login/registro, token guardado en Preferences, guard de rutas y interceptor
- UI: menu lateral, Inicio, Login/Registro, Home (lista), Formulario, Galeria, Plan

## Notas
- Si pruebas en navegador, la geolocalizacion puede ser limitada.
- En dispositivos/emulador, asegure permisos de Camara y Ubicacion.
