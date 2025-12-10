

export const errorLogger = (err, req, res, next) => {
  console.error(`Error occurred at ${new Date().toISOString()}:`);
  console.error(`Path: ${req.method} ${req.path}`);
  console.error(`Error: ${err.message}`);
  console.error(`Stack: ${err.stack}`);
  next(err);
};


export const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;


  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors).map(val => val.message).join(', ');
    return res.status(400).json({
      success: false,
      error: 'Validation Error',
      message: message
    });
  }


  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    const message = `Duplicate value for field: ${field}`;
    return res.status(409).json({
      success: false,
      error: 'Duplicate Entry',
      message: message
    });
  }


  if (err.name === 'CastError') {
    const message = 'Invalid ID format';
    return res.status(400).json({
      success: false,
      error: 'Invalid ID',
      message: message
    });
  }


  res.status(error.statusCode || 500).json({
    success: false,
    error: error.message || 'Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};

