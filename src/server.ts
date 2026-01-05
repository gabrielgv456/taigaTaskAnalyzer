import express from "express";
import dotenv from "dotenv";
import routes from "@controllers/routes/router";
import { notFoundHandler } from "@infrastructure/middlewares/notFoundHandler";
import { errorHandler } from "@infrastructure/middlewares/errorHandler";
import logger from "shared/logger";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use("/v1", routes);

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(port, () => {
  logger.info(`Server running at  http://localhost:${port}`);
});