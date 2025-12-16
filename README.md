# NakMuay Mobile (Ionic + Angular)

Gestión de alumnos de Muay Thai con CRUD conectado a Spring Boot, cámara y geolocalización vía Capacitor, y autenticación con token en Preferences.

## Backend (API)
- URL actual: https://nakmuay-api-nfg4.onrender.com/api
- Endpoints usados:
	- POST /auth/login
	- POST /auth/register
	- GET/POST/PUT/DELETE /alumnos

Para cambiar la URL, edita:
- `src/environments/environment.ts`
- `src/environments/environment.prod.ts`

## Requisitos
- Node 20+
- Ionic CLI (opcional para `serve`): `npm i -g @ionic/cli`

## Instalación
```bash
npm install
```

## Desarrollo
```bash
ionic serve
```

## Build + Capacitor
```bash
ionic build
npx cap sync
```

## Android (opcional)
```bash
ionic build
ionic cap add android
ionic cap sync android
ionic cap open android
```

## Flujo de rutas
- Público: `inicio`, `login`, `registro`
- Privadas (con token): `home`, `alumnos`, `galeria`, `plan`, `admin`
- Tras login/registro → redirige a `inicio`.

## Autenticación
- Interceptor añade `Authorization: Bearer <token>`
- Token persistido con Capacitor Preferences

## Capacitor
- Cámara: base64 para `fotoPerfil`
- Geolocalización: `latitud`/`longitud` y apertura de Google Maps

## Troubleshooting
- Si `npx cap sync` falla por `www` faltante, ejecuta `ionic build` primero.
- Si ves error CORS, habilítalo en Spring Boot (`@CrossOrigin` o filtro global).
