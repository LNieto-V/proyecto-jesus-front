# ESSMAR SIGVI (Frontend)

**Sistema Interno de Gestión de Vías e Infraestructura**

La aplicación cliente de ESSMAR SIGVI, orientada a gestionar y visualizar reportes de infraestructura, captura de incidencias (fugas de agua), levantamiento del inventario técnico (hidrantes), e ingreso de métricas de presión de redes. Forma la base de interacción con los usuarios bajo diferentes perfiles de seguridad.

Esta aplicación se encuentra completamente conectada al modelo Backend-as-a-Service (BaaS) usando **Supabase** (Postgres y Edge Authentication) o bien, hacia una API REST a medida.

## 💻 Entorno y Tecnologías

El cliente es una aplicación SPA optimizada y moderna.

### Componentes Clave:
- **Vue 3 (Composition API):** Lógica visual rápida, escalable y mantenible.
- **Vite (Versión 5.x):** Empaquetador de dependencias extremadamente veloz, compatible con **Node.js 18+**.
- **TypeScript:** Fuertemente tipado para estructuras de datos como `Leak`, `Hydrant` o `PressureReading`.
- **Leaflet:** Integración con mapas vectoriales para plasmar coordenadas.
- **Pinia:** Gestor de estado para la sesión (`useAuthStore`).
- **Vue Router:** Protección estricta de rutas con metas como `requiresAuth` y control de perfiles basado en `role`.
- **Modo Offline:** Cuenta con `useOfflineSync`, un composable propio diseñado para capturar la petición, guardarla en cola local, y vaciarse apenas vuelva el internet.

## ⚙️ Estructura del Proyecto

- `src/components/`: Piezas modulares e interfaz gráfica (formularios de fugas, selectores en mapas).
- `src/composables/`: Lógica de negocio extraída (`useApi` para interceptacines HTTP centralizadas, `useOfflineSync`, `useGeolocation`).
- `src/views/`: Páginas principales del Router.
- `src/stores/`: Lógica central de datos compartidos globalmente.
- `supabase/`: Scripts SQL definitivos o "recetas" con las que sincronizar la estructura relacional local a la nube. Incluye el archivo de reconstrucción limpia.
- `legacy/`: Versiones previas guardadas del prototipado.

---

## 🚀 Instalación y Puesta en Marcha

Para correr el proyecto asegúrate de tener una versión de Node (e.g., v18 o superior).

```bash
# 1. Instalar dependencias
npm install

# 2. Copiar ambiente virtual local y colocar credenciales (Opcional si usas Supabase)
# crear .env y configurar VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY 
# O bien definir VITE_API_URL para apuntar a un servicio FastAPI
# cp .env.example .env

# 3. Lanzar servidor de desarrollo en caliente
npm run dev

# 4. Empaquetar para Producción
npm run build
```

## 🔒 Control de Permisos y Modos

1. **Visitantes Generales (Sin cuenta):** Redirigidos sistemáticamente a `/login`. Solo pueden acceder a la pantalla inicial o crear una cuenta desde allí.
2. **Standard User:** Nivel por defecto. Le habilita interacciones como reportar fugas en el panel (`/fugas/nueva`).
3. **Administrador (`admin`):** Puede acceder al Dashboard principal, listar cualquier registro, visualizar métricas en el mapa e inventario y borrar elementos si lo requiere. (El primer usuario en firmarse recibe admin).

> **Nota para Desarrolladores:** Las llamadas se engloban dentro del helper de interfaz de `useApi()`. Las credenciales y llaves `.env` quedan fuera del control de este rastreador de versiones, pero pueden requerirse para los componentes de autenticación.
