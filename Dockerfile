# Stage 1: Build the app
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy project files (including .env) and build
COPY . .
RUN npm run build

# Stage 2: Serve the app
FROM node:20-alpine

WORKDIR /app

# Install 'serve' globally to host the static files
RUN npm install -g serve

# Copy only the build output from the builder stage
COPY --from=builder /app/dist ./dist

# Expose port 8080 (Cloud Run default)
EXPOSE 8080

# Command to serve the application
CMD ["serve", "-s", "dist", "-l", "8080"]
