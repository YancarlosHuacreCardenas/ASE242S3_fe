# ========================
# ETAPA 1: Construcción (Build)
# ========================
# Usamos una imagen de Node.js para instalar dependencias y compilar la aplicación.
FROM node:lts-alpine as build

# Directorio de trabajo dentro del contenedor
WORKDIR /app

# Copia los archivos de configuración de dependencias para aprovechar el caché de Docker
COPY package.json package-lock.json ./

# Instala las dependencias
RUN npm install

# Copia el resto del código fuente del proyecto
COPY . .

# Compila la aplicación Angular para producción
# AJUSTA LA RUTA DE SALIDA (output-path) según tu configuración si es necesario.
RUN npm run build -- --output-path=./dist/public --configuration production

# ========================
# ETAPA 2: Servir (Serve)
# ========================
# Usamos una imagen ligera de NGINX para servir los archivos estáticos
FROM nginx:alpine

# Copia los artefactos de compilación desde la etapa 'build' al directorio de NGINX
# La ruta de ORIGEN debe coincidir con la ruta de salida de la compilación.
COPY --from=build /app/dist/public /usr/share/nginx/html
# Expone el puerto por defecto de NGINX (80)
EXPOSE 80

# Comando para iniciar NGINX
CMD ["nginx", "-g", "daemon off;"]
