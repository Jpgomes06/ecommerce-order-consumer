import 'dotenv/config';
import mongoose from 'mongoose';
import { makeOrderConsumer } from './factories/consumers/order-consumer-factory';
import { setupApp } from './config/app';
import env from './config/env';

const start = async (): Promise<void> => {
    try {
        await mongoose.connect(env.mongoUrl);
        console.log('MongoDB connected');

        const app = setupApp();
        const consumer = makeOrderConsumer();
        await consumer.start();
        console.log('Consumer started');

        const server = app.listen(env.port, () => {
            console.log(`Server running on port ${env.port}`);
        });

        const gracefulShutdown = () => {
            console.log('Received shutdown signal, closing server...');
            server.close(() => {
                console.log('HTTP server closed');
                mongoose.connection.close(false, () => {
                    console.log('MongoDB connection closed');
                    process.exit(0);
                });
            });
        };

        process.on('SIGTERM', gracefulShutdown);
        process.on('SIGINT', gracefulShutdown);

    } catch (error) {
        console.error('Error starting server:', error);
        process.exit(1);
    }
};

start(); 
