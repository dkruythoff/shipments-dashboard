FROM node:26-alpine

WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .

EXPOSE 8000
USER node
CMD ["npm", "run", "dev"]
