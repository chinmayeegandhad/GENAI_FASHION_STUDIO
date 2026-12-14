/**
 * Central Error Handling Middleware
 */

export function notFoundHandler(req, res, next) {
  res.status(404).json({
    success: false,
    error: `Endpoint not found: ${req.method} ${req.originalUrl}`,
  });
}

export function errorHandler(err, req, res, next) {
  console.error(`[Error] ${err.message}`, err.stack);

  // Handle malformed JSON body errors
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({
      success: false,
      error: "Malformed JSON payload in request body.",
    });
  }

  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    error: err.message || "An unexpected internal server error occurred.",
  });
}
