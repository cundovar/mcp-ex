FROM node:20-alpine

WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm install --production

COPY . .

EXPOSE 3001

ENV PORT=3001
ENV DEEPSEEK_API_KEY=""

CMD ["node", "src/index.js"]
