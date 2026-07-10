
## Instalar dependencias y dependencias de desarrollo

```bash
pnpm add lucide-react jose bcryptjs && pnpm add -D @types/bcryptjs prisma
```

**lucide-react:** Iconos listos para usar en tu frontend (react).

**jose:** Una librería de criptografía moderna y ultra ligera. La usaremos para generar y verificar tokens JWT. La elegimos en lugar de jsonwebtoken porque jose es compatible con las Edge Functions (que es donde se ejecutan los middlewares de Next.js).

**bcryptjs:** y su tipo @types/bcryptjs: Para encriptar las contraseñas antes de guardarlas en la base de datos de manera segura.

**prisma:** El ORM (Object-Relational Mapping) que nos permitirá interactuar con la base de datos de forma fácil mediante tipado TypeScript.

### Prisma (BD)

Dependencias de Prisma para JS

Cliente
```bash
pnpm add @prisma/client
```
Driver
```bash
pnpm add better-sqlite3 @prisma/adapter-better-sqlite3 && pnpm add -D @types/better-sqlite3
```

**Iniciar Base de Datos**

```bash
pnpm prisma init --datasource-provider sqlite
```

Crea una carpeta llamada prisma en la raíz del proyecto, dentro crea otro archivo llamado schema.prisma.

```bash
pnpm prisma migrate dev --name init
```
Una vez que guardes el archivo, ejecuta en tu terminal para aplicar los cambios a la base de datos local SQLite


```bash
npx prisma generate
```