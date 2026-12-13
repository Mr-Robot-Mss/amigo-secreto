# Los Polluelos — Amigo secreto online

## Requisitos
Node.js 22 o superior, cuenta Supabase, GitHub y Vercel. No hay dependencias npm de producción.

## 1. Crear base de datos
En https://supabase.com/dashboard crea un proyecto. Abre SQL Editor, New query, copia todo `supabase/schema.sql` y pulsa Run.

## 2. Crear sorteo único y códigos privados
Desde la carpeta raíz, ejecuta `npm run setup`. Se generan `sorteo-privado.sql` e `invitaciones-privadas.txt`. No subas ni compartas estos archivos. En SQL Editor ejecuta el contenido completo de `sorteo-privado.sql` una sola vez. El archivo contiene las asignaciones: no lo leas si deseas mantener la sorpresa. La consulta falla si ya existe un sorteo; no sobrescribe resultados.

## 3. Publicar
Crea un repositorio privado en GitHub. Desde la raíz ejecuta:
```
git init
git add .
git commit -m "Los Polluelos"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/los-polluelos.git
git push -u origin main
```
En https://vercel.com/new importa el repositorio. Framework preset: Other. Deja la raíz del proyecto y usa el directorio de salida `public` (configurado en vercel.json). Sin comando de compilación. En Environment Variables agrega SUPABASE_URL (URL del proyecto) y SUPABASE_SERVICE_ROLE_KEY (clave legacy service_role del proyecto, no anon ni publishable). Busca estos valores en el dashboard de Supabase, configuración del proyecto / API Keys y Data API. Nunca uses prefijo público para la clave. Pulsa Deploy. Si modificas variables después, vuelve a desplegar.

## 4. Compartir
Envía la URL de producción a todos. Envía por privado a cada persona su propio código desde invitaciones-privadas.txt. No compartas el listado completo. Cada persona selecciona su nombre, pega su código y confirma. Puede consultar el mismo resultado siempre. No es un PIN corto: tiene 24 caracteres hexadecimales aleatorios para proteger contra intentos de adivinación.

## Pruebas
`npm test` ejecuta 10.000 sorteos y comprueba unicidad, ausencia de autoasignación y generación de códigos. Para probar localmente copia `.env.example` a `.env.local`, rellena las variables y ejecuta `npx vercel dev` (requiere cuenta/configuración Vercel). Después de publicar, comprueba la carga de los 9 nombres y un código incorrecto. Una consulta con código válido marca a la persona como participante; usa un proyecto de pruebas si no quieres alterar el progreso real.

## Reinicio (solo administrador)
No hay botón público de reinicio. Para un nuevo evento, crea primero un nuevo proyecto de Supabase y genera nuevos archivos privados tras mover los anteriores a una ubicación segura. Repite la instalación y cambia las variables de Vercel. Así no se altera accidentalmente un sorteo activo.

## Seguridad y limitaciones
La base impone destinatarios únicos y distintos del emisor. El sorteo se genera una sola vez mediante una permutación aleatoria sin puntos fijos. Las consultas simultáneas solo registran la primera fecha de revelación y no modifican asignaciones. Los códigos se guardan como SHA-256; la API solo devuelve el nombre autorizado. La clave service_role permanece en el servidor. El administrador con acceso SQL puede consultar las asignaciones; la privacidad no es criptográfica frente al administrador. Si alguien comparte su código, otros pueden consultar su resultado. El progreso es público, los emparejamientos no. No se han ejecutado pruebas contra una instancia real de Supabase o Vercel en este entorno. No se incluye protección adicional de rate limiting; los códigos tienen 96 bits aleatorios. 
