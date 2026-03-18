#build stage

FROM node:22-alpine AS build

# Set the working directory in the container
WORKDIR /app

# Copy package.json and package-lock.json to the working directory
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application code to the working directory
COPY . .

# Build the application
RUN npm run build

#production stage
FROM node:22-alpine

WORKDIR /app

# Install serve to serve the built application
RUN npm install -g serve

#

## Copy the built application from the build stage
COPY --from=build /app/dist ./dist

# Expose the port that the application will run on
EXPOSE 3000

# Start the application using serve
CMD ["serve", "-s", "dist", "-l", "3000"] 
# The -s flag tells serve to serve the static files from the dist directory, and the -l flag specifies the port to listen on (3000 in this case).