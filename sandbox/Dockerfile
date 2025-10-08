FROM node:18-alpine
WORKDIR /app
RUN apk add --no-cache python3 docker-cli
COPY package.json package-lock.json* ./
RUN npm install --omit=dev
COPY src ./src
EXPOSE 7070
CMD ["node", "src/index.js"]
