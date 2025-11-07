FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy project files
COPY . .

# Expose BrowserSync port
EXPOSE 3000
EXPOSE 3001

CMD ["npx", "gulp"]