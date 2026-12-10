FROM node:24

#set working directory inside the container
WORKDIR /app

#copy package file
COPY package*.json ./

#install production dependencies
RUN npm ci --omit=dev

#copy the remaining application files
COPY . .

#Application port
EXPOSE 5001

#start the backend server
CMD ["node", "server.js"]