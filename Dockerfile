FROM node:22-alpine

WORKDIR /app

RUN npm install -g tsx@4 typescript@5

COPY container ./container

EXPOSE 8080

CMD ["tsx", "container/server.ts"]
