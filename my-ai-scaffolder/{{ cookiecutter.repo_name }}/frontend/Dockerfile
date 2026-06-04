FROM node:{{ cookiecutter.node_version }}-alpine

WORKDIR /app

COPY package.json package.json
COPY tsconfig.json tsconfig.json
COPY next.config.js next.config.js
COPY next-env.d.ts next-env.d.ts

RUN npm install

COPY app ./app
COPY components ./components
COPY lib ./lib

EXPOSE 3000

CMD ["npm", "run", "dev"]
