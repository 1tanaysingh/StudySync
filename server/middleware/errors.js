export const notFound = (req,res) => res.status(404).json({ message: 'Route not found' });
export const errorHandler = (err,req,res,next) => {
  if (err.name === 'CastError') return res.status(400).json({ message: 'Invalid resource ID' });
  if (err.code === 11000) return res.status(409).json({ message: 'That email or username is already in use' });
  res.status(err.statusCode || 500).json({ message: err.message || 'Something went wrong' });
};
