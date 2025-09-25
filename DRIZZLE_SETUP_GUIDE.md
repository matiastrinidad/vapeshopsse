# 🛠️ Guía Step-by-Step: Configuración de Drizzle + Neon PostgreSQL

Esta guía documenta el proceso completo para solucionar problemas de configuración de Drizzle Kit con Neon PostgreSQL y Better Auth.

## 🔍 **Problema Inicial**

- ❌ `pnpm drizzle-kit generate` no funcionaba
- ❌ `pnpm drizzle-kit migrate` fallaba
- ❌ `pnpm drizzle-kit push` no conectaba
- ❌ Errores de configuración y archivos duplicados

## 📋 **Paso a Paso de la Solución**

### **Paso 1: Limpiar Variables de Entorno Duplicadas**

**Problema**: `.env.local` tenía `DATABASE_URL` definida dos veces

**Solución**:
```bash
# Editar .env.local y dejar solo una definición limpia:
```

```env
# Database
DATABASE_URL="postgresql://neondb_owner:npg_6GwkBLQX9JSC@ep-frosty-waterfall-acuqkxrw-pooler.sa-east-1.aws.neon.tech/neondb?sslmode=require"

# Auth Providers
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# Better Auth
BETTER_AUTH_SECRET="FS4zhKyU0E3AdpjUmzIb46ZAfWQC9umm"
BETTER_AUTH_URL="http://localhost:3000"
NEXT_PUBLIC_BETTER_AUTH_URL="http://localhost:3000"
```

### **Paso 2: Resolver Conflicto de Archivos de Base de Datos**

**Problema**: Dos archivos de database en ubicaciones diferentes
- `src/db/drizzle.ts` (creado por el usuario)
- `src/lib/database.ts` (esperado por Better Auth)

**Solución**: Crear el archivo en la ubicación correcta esperada por Better Auth

```typescript
// src/lib/database.ts
import { drizzle } from 'drizzle-orm/neon-serverless';
import { neon } from '@neondatabase/serverless';

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is not set');
}

const sql = neon(process.env.DATABASE_URL);
export const db = drizzle(sql);
```

### **Paso 3: Actualizar Configuración de Drizzle Kit**

**Problema**: `drizzle.config.ts` no cargaba las variables de entorno

**Solución**: Agregar importación y configuración de dotenv

```typescript
// drizzle.config.ts
import { defineConfig } from 'drizzle-kit';
import { config } from 'dotenv';

// ✅ Cargar variables de entorno
config({ path: '.env.local' });

export default defineConfig({
  schema: './src/lib/schema.ts',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
  verbose: true,  // ✅ Para debug
  strict: true,   // ✅ Para validación
});
```

### **Paso 4: Verificar Schema de Drizzle**

**Verificar que el schema esté correctamente formateado**:

```typescript
// src/lib/schema.ts
import { pgTable, text, timestamp, boolean } from "drizzle-orm/pg-core";

export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").default(false).notNull(),
  image: text("image"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
});

export const session = pgTable("session", {
  id: text("id").primaryKey(),
  expiresAt: timestamp("expires_at").notNull(),
  token: text("token").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .$onUpdate(() => new Date())
    .notNull(),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
});

export const account = pgTable("account", {
  id: text("id").primaryKey(),
  accountId: text("account_id").notNull(),
  providerId: text("provider_id").notNull(),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),
  idToken: text("id_token"),
  accessTokenExpiresAt: timestamp("access_token_expires_at"),
  refreshTokenExpiresAt: timestamp("refresh_token_expires_at"),
  scope: text("scope"),
  password: text("password"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .$onUpdate(() => new Date())
    .notNull(),
});

export const verification = pgTable("verification", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
});
```

### **Paso 5: Limpiar Archivos Duplicados**

```bash
# Eliminar directorio duplicado
rm -rf src/db/
```

### **Paso 6: Ejecutar Comandos de Drizzle**

**Ahora todos los comandos funcionan correctamente**:

```bash
# 1. Generar migraciones
pnpm drizzle-kit generate
```

**Salida esperada**:
```
4 tables
account 13 columns 0 indexes 1 fks
session 8 columns 0 indexes 1 fks
user 7 columns 0 indexes 0 fks
verification 6 columns 0 indexes 0 fks
```

```bash
# 2. Aplicar migraciones
pnpm drizzle-kit migrate
```

**Salida esperada**:
```
✓ migrations applied successfully!
```

```bash
# 3. Push directo (alternativo)
pnpm drizzle-kit push
```

**Salida esperada**:
```
✓ Pulling schema from database...
[i] No changes detected
```

## 🎯 **Puntos Clave de la Solución**

### **1. Variables de Entorno**
- ✅ Solo una definición de `DATABASE_URL`
- ✅ Formato correcto de connection string de Neon
- ✅ Quotes correctas en el archivo `.env.local`

### **2. Estructura de Archivos**
```
src/
├── lib/
│   ├── database.ts ✅ (Driver neon-serverless)
│   ├── schema.ts ✅ (Schema Better Auth)
│   └── auth.ts ✅ (Configuración Better Auth)
drizzle.config.ts ✅ (Con dotenv config)
```

### **3. Configuración Correcta**
- ✅ `drizzle.config.ts` carga `.env.local` con dotenv
- ✅ Schema apunta a la ruta correcta
- ✅ Driver compatible con Neon (`neon-serverless`)
- ✅ Better Auth usa el archivo `src/lib/database.ts`

### **4. Comandos de Verificación**
```bash
# Verificar que todo funciona
pnpm drizzle-kit generate  # ✅ Genera migraciones
pnpm drizzle-kit migrate   # ✅ Aplica a DB
pnpm drizzle-kit push      # ✅ Push directo
```

## 🚨 **Errores Comunes y Soluciones**

### **Error: "No schema changes, nothing to migrate"**
**Causa**: Las migraciones ya están aplicadas
**Solución**: Normal, significa que está actualizado ✅

### **Error: "DATABASE_URL is not set"**
**Causa**: Variables de entorno no se cargan
**Solución**: Agregar `config({ path: '.env.local' })` en `drizzle.config.ts` ✅

### **Error: "Can't connect to remote instances"**
**Causa**: Driver incorrecto
**Solución**: Usar `neon-serverless` para Neon PostgreSQL ✅

### **Error: "Schema file not found"**
**Causa**: Ruta incorrecta en config
**Solución**: Verificar que `schema: './src/lib/schema.ts'` sea correcta ✅

## 🎉 **Resultado Final**

✅ **Base de datos Neon PostgreSQL conectada**
✅ **4 tablas creadas** (user, session, account, verification)
✅ **Migraciones funcionando perfectamente**
✅ **Better Auth configurado correctamente**
✅ **Drizzle Kit completamente operativo**

## 📚 **Comandos Útiles para el Futuro**

```bash
# Generar nueva migración después de cambios en schema
pnpm drizzle-kit generate

# Aplicar migraciones pendientes
pnpm drizzle-kit migrate

# Push directo sin migraciones (desarrollo)
pnpm drizzle-kit push

# Ver estado de la base de datos
pnpm drizzle-kit studio
```

---

**🎯 Esta configuración está lista para producción y completamente funcional con Better Auth + Next.js 15**