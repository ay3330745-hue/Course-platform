// Wraps an async route handler so thrown/rejected errors are forwarded to
// Express's centralized error handler in server.js, instead of every
// controller needing its own try/catch + res.status(500).json(...) block.
//
// Before:
//   export const signup = async (req, res) => {
//     try { ... } catch (err) { res.status(500).json({ success:false, message: err.message }); }
//   };
//
// After:
//   export const signup = asyncHandler(async (req, res) => {
//     ...
//   });
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

export default asyncHandler;
