# frontend/Dockerfile
FROM node:18-alpine

WORKDIR /app

# Copie package.json et package-lock (si existant) et installe deps
COPY package.json ./
RUN npm install --production

# Copie le reste de l'app
COPY . .

EXPOSE 3000

# Démarre le serveur express
CMD ["node", "server.js"]
