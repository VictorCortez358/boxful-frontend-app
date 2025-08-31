# Frontend de Gestión de Órdenes

Este es el frontend de una aplicación web, construido como parte de una prueba técnica. La aplicación permite a los usuarios **gestionar órdenes**.

### Características Principales
  * **Autenticación**: Los usuarios deben registrarse e iniciar sesión para acceder a la aplicación.
  * **Gestión de Órdenes**: Permite crear, visualizar y gestionar órdenes de envío.
  * **Responsive Design**: Debido a la falta de tiempo por cuestiones laborales, no se implementó un diseño completamente responsivo o no al menos al 100%.
  * **Tecnologías**: Desarrollado con **Next.js** y **Ant Design**.
-----

### Requisitos del Proyecto

Para ejecutar este proyecto en tu máquina, asegúrate de tener instaladas las siguientes herramientas:

  * **Node.js** (versión 18.x o superior)
  * **npm** o **yarn**
  * **El backend de la API** debe estar corriendo y accesible.

-----

### Configuración del Proyecto

1.  **Clonar el repositorio:**

    ```bash
    git clone https://github.com/VictorCortez358/boxful-frontend-app.git
    ```

2.  **Instalar dependencias:**

    ```bash
    npm install
    ```

3.  **Configurar variables de entorno:**
    Crea un archivo `.env.local` en la raíz del proyecto y agrega la URL de la API del backend.

    ```env
    NEXT_PUBLIC_API_URL="http://localhost:4000"
    ```

-----

### Scripts de Ejecución

Usa el siguiente comando para iniciar la aplicación en modo desarrollo:

```bash
npm run dev
```

La aplicación estará disponible en tu navegador en `http://localhost:3000`.

-----

### Estructura del Código

El código está organizado de manera modular para facilitar su comprensión y mantenimiento:

  * `app/`: Contiene las páginas y el enrutamiento de Next.js.
  * `components/`: Componentes reutilizables.
  * `context/`: Contexto de React para la gestión del estado global.

-----

#### Desarrollado por Víctor Cortez - Software Developer