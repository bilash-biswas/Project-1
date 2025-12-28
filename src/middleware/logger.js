import winston from "winston";

const middlewareLogger = winston.createLogger({
  level: "info",
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.File({ filename: "middleware.log" }),
    new winston.transports.Console({ format: winston.format.simple() }),
  ],
});

const requestLogger = (req, res, next) => {
  middlewareLogger.info({
    method: req.method,
    url: req.url,
    ip: req.ip,
    userAgent: req.get("User-Agent"),
    timestamp: new Date().toISOString(),
  });
  next();
};

export { middlewareLogger, requestLogger };
