import express, { Request, Response } from 'express';
import cors from 'cors';
import postsRouter from './routes/posts';

const app = express();
const port = process.env.PORT ? Number(process.env.PORT) : 4000;

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

app.use('/api/posts', postsRouter);

app.get('/', (req: Request, res: Response) => {
  res.send({ status: 'OK', message: 'Personal blog API is running.' });
});

app.listen(port, () => {
  console.log(`Backend running at http://localhost:${port}`);
});
