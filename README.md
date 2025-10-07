# 💬 Real-Time Chat App

A full-stack real-time chat app built with **NestJS**, **React (Vite)**, **Socket.IO**, and **Prisma ORM**,  
deployed with **PM2 (cluster mode)** and fully **Dockerized**.

---

## 🧩 Tech Stack

| Layer | Technology |
|--------|-------------|
| Frontend | React + Vite + Socket.IO client |
| Backend | NestJS + Prisma + Socket.IO Gateway |
| Database | SQLite (via Prisma ORM) |
| Real-Time Sync | Redis Pub/Sub Adapter |
| Process Manager | PM2 (Cluster Mode) |
| Containerization | Docker + Docker Compose |

---

## 🧱 Folder Structure

```
chat-app/
├── client/
│   ├── src/
│   ├── Dockerfile
│
├── server/
│   ├── src/
│   ├── prisma/
│   ├── pm2.config.js
│   ├── Dockerfile
│
└── docker-compose.yml
```

---

## 🚀 Setup Instructions

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/fethiya37/chat-app.git
cd chat-app
```

### 2️⃣ Run with Docker

```bash
docker compose up --build
```

- **Frontend:** http://localhost:5173  
- **Backend:** http://localhost:3000  

---

### 🧱 Verify Docker Containers

Once Docker finishes building, verify that all containers are running:

```bash
docker ps
```

You should see output like this:

```
CONTAINER ID   IMAGE                    STATUS         PORTS
a1b23c4d5e6f   chat-app-chat-client     Up             0.0.0.0:5173->80/tcp
b2c34d5e6f7g   chat-app-chat-server     Up             0.0.0.0:3000->3000/tcp
c3d45e6f7g8h   redis:alpine             Up             0.0.0.0:6379->6379/tcp
```

✅ If you see `chat-client`, `chat-server`, and `redis` all “Up”, it means your Docker environment is running successfully.

---

## 🥪 Test the App

Once Docker is up and running, open the following URLs:

| Purpose              | URL                                            | Notes 
|----------            |-----                                           |-------
| Frontend (Chat UI)   | [http://localhost:5173](http://localhost:5173) | Main chat interface for users 
| Backend (NestJS API) | [http://localhost:3000](http://localhost:3000) | Used internally by Socket.IO (shows `404` if opened — this is normal) 

### 🤍 Testing Instructions

1. Open **two browsers** (or separate tabs):  
   - Browser 1 → go to [http://localhost:5173](http://localhost:5173) → click **Login as Alice**  
   - Browser 2 → go to [http://localhost:5173](http://localhost:5173) → click **Login as Bob**
2. Type a message as Alice — it appears instantly on Bob’s screen.  
3. Type back as Bob — Alice sees it in real-time. ⚡

✅ This demonstrates that the WebSocket system works properly across both Dockerized containers and multiple instances (via PM2 cluster mode).

---

## 🥠 PM2 Cluster Test (Inside Container)

To see PM2 processes running:

```bash
docker exec -it chat-server npx pm2 list
```

Expected output: multiple instances of `chat-server`.

---

## 🧩 Screenshots

| Description               | Screenshot |
|--------------             |-------------|
| Chat Login                | ![Chat Login](./screenshots/chat-login.png) |
| Chat (Alice)              | ![Chat Alice](./screenshots/chat-alice.png) |
| Chat (Bob)                | ![Chat Bob](./screenshots/chat-bob.png) |
| Docker Containers Running | ![Docker Containers](./screenshots/docker-containers.png) |
| PM2 Cluster View          | ![PM2 Cluster](./screenshots/pm2-cluster.png) |

---

## ✅ Features
- Real-time messaging (Socket.IO + Redis)
- Persistent chat history (Prisma ORM)
- Scalable backend via PM2 cluster
- Fully Dockerized setup
- Simple test users: **Alice** and **Bob**

---

## 🧮 Troubleshooting

| Issue                             | Cause                      | Fix 
|-------                            |-------                     |-----
| Port 3000/5173 already in use     | Previous instance running  | Stop all containers: `docker compose down` then retry `docker compose up --build` 
| Frontend can't connect to backend | CORS or API URL mismatch   | Ensure `VITE_API_URL=http://chat-server:3000` is set in `docker-compose.yml` 
| PM2 command not found             | PM2 not installed globally | Use `docker exec -it chat-server npx pm2 list` instead 
| Redis connection error            | Redis not started yet      | Restart all: `docker compose down && docker compose up --build` 

---

## 👨‍💻 Author
**Fetiya**  
📧 fetiyeseid@gmail.com

