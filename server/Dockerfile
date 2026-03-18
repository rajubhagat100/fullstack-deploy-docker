FROM node:22-alpine

WORKDIR /app

# Copy package.json and package-lock.json to the working directory
COPY package*.json ./  

# Install dependencies
RUN npm install

# Copy the rest of the application code to the working directory first . = current directory in the host(host means the local machine), . = current directory in the container
COPY . .

# Expose the port that the server will run on
EXPOSE 4000

# Start the server
CMD ["npm", "start"]