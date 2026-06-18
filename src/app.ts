import express from 'express';
import config from './config/default';
import connectDB from './config/db';
import Logger from './config/Logger';
import loginRoutes from './routes/Login.routes';
import ProductRoutes from './routes/Product.routes';
const app = express();

app.use(express.json());

// Routes
app.use('/api', loginRoutes);
app.use('/api', ProductRoutes);




const bootstrap = async () => {
    await connectDB();

    app.listen(config.port, config.host, () => {
        Logger.info(`Server is running on ${config.host}:${config.port}`);
    });
};

bootstrap().catch((error) => {
    Logger.error(`Failed to start server: ${error instanceof Error ? error.message : 'Unknown error'}`);
    process.exit(1);
});
