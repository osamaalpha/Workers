import 'dotenv/config';
import express from 'express';
import bodyParser from 'body-parser';
import { security } from './middlewares/security';
import { errorMiddleware } from './middlewares/error';
import { jobs } from './routes/jobs';
import { tasks } from './routes/tasks';
import { userAuth, workerAuth } from './core/Auth';
import cookieParser from 'cookie-parser';
import { login } from './routes/login';

const app = express();
app.use(bodyParser.json({ limit: '1mb' }));
app.use(cookieParser());

const api = express.Router();
app.use(...security);
api.use('/login', login);
api.use('/jobs', userAuth, jobs);
api.use('/tasks', workerAuth, tasks);

app.use('/api', api);
app.use(errorMiddleware);

export default app;
