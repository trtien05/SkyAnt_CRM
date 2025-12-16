FROM node:20

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

ENV NEXT_PUBLIC_API_BASE_URL=https://api.skyhomevietnam.com.vn/api/admin

ENV NEXT_PUBLIC_AUTH_URL=https://api.skyhomevietnam.com.vn/api/auth

ENV NEXT_PUBLIC_STORAGE_URL=https://storage.googleapis.com/skyhomevietnam

ENV NEXT_PUBLIC_NOTIFICATIONS_URL=https://notification.skyhomevietnam.com.vn

RUN npm run build

RUN rm -rf ./src

CMD ["npm", "run", "start"]