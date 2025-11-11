import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import fileUpload from "express-fileupload";
import routers from "./routers/index.js";
import dbConnection from "./database/dbConnection.js";
import errorMiddleware from "./middlewares/error.js";
import { setJsonContentType } from "./middlewares/contentType.js";
const app = express();

dotenv.config({ path: "./env/config.env" });

app.use(
  cors({
    origin: [process.env.PROJECT_URL],
    methods: ["GET", "POST", "DELETE", "PUT"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  fileUpload({
    useTempFiles: true,
    tempFileDir: "/tmp/",
  })
);
app.use(setJsonContentType);

app.use("/api/v1", routers);

app.get("/", (req, res) => {
  res.json({
    message: "Hello Portfolio API v1 🌈.",
  });
});

dbConnection();
app.use(errorMiddleware);
export default app;
