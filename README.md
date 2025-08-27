# E-commerce Order Consumer

A microservice that consumes order messages from AMQP queue and stores them in MongoDB.

## 🚀 What it does

This service:
1. **Consumes orders** from AMQP queue (RabbitMQ/CloudAMQP)
2. **Processes orders** using business logic
3. **Stores orders** in MongoDB Atlas
4. **Provides health check** endpoint for monitoring

## 🛠️ Tech Stack

- **Runtime**: Node.js + TypeScript
- **Framework**: Express.js (minimal setup)
- **Database**: MongoDB Atlas
- **Queue**: AMQP (RabbitMQ/CloudAMQP)
- **Deployment**: Fly.io
- **Monitoring**: Grafana (logs)

## 📁 Project Structure

```
src/
├── domain/
│   ├── entities/order.ts           # Order data model
│   ├── services/process-order-service.ts  # Business logic
│   └── contracts/repository.ts     # Repository interface
├── infra/
│   ├── db/mongodb/                 # MongoDB implementation
│   └── queue/order-consumer.ts     # AMQP consumer
└── main/
    ├── config/                     # App configuration
    ├── factories/                  # Dependency injection
    └── server.ts                   # Application entry point
```

## 🔧 Environment Variables

```bash
# Required for production
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/orders
RABBITMQ_URL=amqp://user:pass@host:5672

# Optional
PORT=3000
QUEUE_NAME=orders_queue
NODE_ENV=production
```

## 🚀 Getting Started

### Development
```bash
npm install
npm run dev
```

### Production Build
```bash
npm run build
npm start
```

### Docker
```bash
docker build -t order-consumer .
docker run -p 3000:3000 order-consumer
```

## 📊 Monitoring

- **Ping**: `GET /ping`
- **Logs**: Monitored via Grafana
- **Deployment**: Automated via Fly.io

The consumer listens to the AMQP queue, processes incoming orders through the business service, and persists them using the repository pattern.