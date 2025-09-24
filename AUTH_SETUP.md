# 🔐 Configuración de Autenticación - VapeShop CBA

Este documento describe cómo configurar el sistema de autenticación implementado con Better Auth, Drizzle ORM y Neon PostgreSQL.

## ✅ Implementación Completada

- ✅ **Better Auth** configurado con soporte para Google OAuth y email/password
- ✅ **Drizzle ORM** con esquema de base de datos para autenticación
- ✅ **Modal de Login** muy bonito y minimalista con animaciones
- ✅ **Protección del Carrito** - Solo usuarios autenticados pueden acceder
- ✅ **Header con Autenticación** - Botón de login/logout y menú de usuario
- ✅ **Cookies Plugin** de Next.js para Better Auth

## 🛠️ Configuración Requerida

### 1. Base de Datos Neon PostgreSQL

1. Crea una cuenta en [Neon](https://neon.tech/)
2. Crea una nueva base de datos
3. Copia tu connection string y reemplázala en `.env.local`:

```env
DATABASE_URL="postgresql://username:password@ep-example-123456.us-east-1.aws.neon.tech/neondb?sslmode=require"
```

### 2. Google OAuth

1. Ve a [Google Cloud Console](https://console.cloud.google.com/)
2. Crea un nuevo proyecto o selecciona uno existente
3. Habilita la Google+ API
4. Crea credenciales OAuth 2.0:
   - **Authorized JavaScript origins**: `http://localhost:3000`, `https://your-domain.com`
   - **Authorized redirect URIs**: `http://localhost:3000/api/auth/callback/google`
5. Copia las credenciales en `.env.local`:

```env
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
```

### 3. Better Auth Secret

Genera una clave secreta segura (mínimo 32 caracteres):

```bash
# Genera una clave aleatoria
openssl rand -hex 32
```

Agrégala en `.env.local`:

```env
BETTER_AUTH_SECRET="your-super-secret-key-here-minimum-32-characters"
```

### 4. Migración de Base de Datos

Ejecuta los siguientes comandos para crear las tablas necesarias:

```bash
# Genera los archivos de migración
pnpm drizzle-kit generate

# Aplica las migraciones a la base de datos
pnpm drizzle-kit migrate
```

## 🎨 Características del Modal de Login

- **Diseño Minimalista**: Interfaz limpia y moderna
- **Animaciones Suaves**: Transiciones fluidas con Framer Motion
- **Login Social**: Integración con Google OAuth
- **Email/Password**: Sistema tradicional de credenciales
- **Responsive**: Adaptable a todos los dispositivos
- **Validación**: Estados de error y loading
- **Toggle**: Cambio entre login y registro

## 🛡️ Protección del Carrito

- **Middleware de Autenticación**: Verifica la sesión del usuario
- **Redirección Automática**: Muestra modal de login si no está autenticado
- **Estado Persistente**: Mantiene el carrito después del login
- **Experiencia Fluida**: Transiciones suaves entre estados

## 🎯 Componentes Implementados

### `LoginModal.tsx`
Modal principal de autenticación con:
- Google OAuth integration
- Email/password forms
- Animaciones con Framer Motion
- Estados de loading y error

### `Header.tsx` - Actualizado
- Botón de login cuando no está autenticado
- Menú de usuario con foto de perfil
- Dropdown con información del usuario
- Opción de logout

### `CartPage.tsx` - Protegido
- Verificación de autenticación
- Estados de loading
- Pantalla de login requerido
- Integración completa con el carrito

## 🔧 Variables de Entorno

Crea un archivo `.env.local` con las siguientes variables:

```env
# Database
DATABASE_URL="postgresql://username:password@ep-example-123456.us-east-1.aws.neon.tech/neondb?sslmode=require"

# Auth Providers
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# Better Auth
BETTER_AUTH_SECRET="your-super-secret-key-here-minimum-32-characters"
BETTER_AUTH_URL="http://localhost:3000"
NEXT_PUBLIC_BETTER_AUTH_URL="http://localhost:3000"
```

## 🚀 Cómo Usar

1. **Login**: Haz clic en "Iniciar Sesión" en el header
2. **Google OAuth**: Usa el botón "Continuar con Google"
3. **Email/Password**: Completa el formulario tradicional
4. **Acceso al Carrito**: Una vez autenticado, podrás acceder al carrito
5. **Logout**: Usa el menú dropdown del usuario

## 🎁 Funcionalidades Extra

- **Persistencia de Carrito**: El carrito se mantiene después del login
- **Gestión de Sesiones**: Cookies seguras con Better Auth
- **Responsive Design**: Funciona en mobile y desktop
- **Animaciones**: Micro-interacciones pulidas
- **Error Handling**: Manejo elegante de errores

## 📱 Estados de la Aplicación

1. **Usuario No Autenticado**:
   - Muestra botón "Iniciar Sesión"
   - Carrito bloqueado con pantalla de login

2. **Usuario Autenticado**:
   - Avatar/menú de usuario en header
   - Acceso completo al carrito
   - Opción de logout

3. **Proceso de Autenticación**:
   - Modal bonito con opciones
   - Estados de loading
   - Redirección automática

¡El sistema de autenticación está completamente implementado y listo para uso! 🎉