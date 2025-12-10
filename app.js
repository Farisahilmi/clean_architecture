// =========================
// Core Dependencies (ESM)
// =========================
import createError from "http-errors";
import express from "express";
import path from "path";
import cookieParser from "cookie-parser";
import logger from "morgan";
import { fileURLToPath } from "url";

// =========================
// Routers
// =========================
import indexRouter from "./routes/index.js";
import usersRouter from "./routes/users.js";

// =========================
// __dirname Replacement (ESM)
// =========================
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// =========================
// Initialize Express
// =========================
const app = express();

// =========================
// View Engine Setup
// =========================
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// =========================
// Middlewares
// =========================
app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

// =========================
// Routes
// =========================
app.use("/", indexRouter);
app.use("/users", usersRouter);

// =========================
// 404 Handler
// =========================
app.use((req, res, next) => {
  next(createError(404, "Halaman tidak ditemukan"));
});

// =========================
// Error Handler
// =========================
app.use((err, req, res, next) => {
  const status = err.status || err.statusCode || 500;

  // Set locals
  res.locals.message = err.message;
  res.locals.error = req.app.get("env") === "development" ? err : {};

  // Render error page
  res.status(status);
  res.render("error", {
    title: "Error",
    status,
    message: err.message,
  });
});

// =========================
// Export (ESM)
// =========================
export default app;