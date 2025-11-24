import express from 'express';
import type { Request, Response } from 'express';
const app = express();
import cors from 'cors';
import router from './app/router/index.js';



app.use(express.json());
app.use(cors())

app.use(router)

app.get("/", (req: Request, res: Response) => {
  res.send("Diploma student management project");
});


export default app;