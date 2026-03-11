FROM node:22-alpine

WORKDIR /app

COPY my-app/package.json my-app/package-lock.json* ./

RUN npm install

COPY my-app .

RUN npm run build

EXPOSE 3000

CMD ["npm","start"]