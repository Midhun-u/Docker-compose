ARG node_version=node:25-alpine

FROM ${node_version}

WORKDIR /app

COPY ./package*.json ./

RUN npm install

COPY . .

EXPOSE 5000

CMD [ "node" , "server.js"]