FROM node:20

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# Pre-create and ensure permissions on build directories
RUN mkdir -p /app/.nuxt /app/.output && chmod -R 755 /app

EXPOSE 3000

CMD ["npm", "run", "dev"]
