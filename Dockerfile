# Stage 1: Build the frontend
FROM node:18 AS frontend-builder
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm install
COPY frontend/ ./
RUN npm run build

# Stage 2: Setup the backend and serve
FROM node:18
WORKDIR /app/backend
COPY backend/package*.json ./
RUN npm install
COPY backend/ ./

# Copy built frontend assets from the builder stage
# The backend is configured to look for ../frontend/build
COPY --from=frontend-builder /app/frontend/build ../frontend/build

EXPOSE 5050
ENV NODE_ENV=production

CMD ["npm", "start"]
