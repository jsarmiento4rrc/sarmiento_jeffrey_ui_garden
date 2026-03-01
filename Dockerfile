# Step 1: Use a lightweight Node image (Updated to v20 for Storybook compatibility)
FROM node:20-alpine

# Step 2: Set the working directory inside the container
WORKDIR /app

# Step 3: Copy package configuration and install dependencies
COPY package*.json ./
RUN npm install

# Step 4: Copy the rest of the project files
COPY . .

# Step 5: Build the static Storybook files
RUN npm run build-storybook

# Step 6: Install a lightweight web server to host the files
RUN npm install -g http-server

# Step 7: Expose the port the server will use
EXPOSE 8080

# Step 8: Start the server and point it to the built Storybook folder
CMD ["http-server", "storybook-static", "-p", "8080"]