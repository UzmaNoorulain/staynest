// function wrapAsync(fn) {
//   return function (req, res, next) {
//     fn(req, res, next).catch(next);
//   };
// }

// shorthand version of the above function
// this is used to wrap async functions in the routes to catch any errors and pass them to the error handling middleware
//in simple words, it is used to handle errors in async functions in the routes.
// It takes an async function as an argument and returns a new function that calls
// the original function and catches any errors that occur,
// passing them to the next middleware (error handling middleware) for processing.
module.exports = (fn) => {
  return (req, res, next) => {
    fn(req, res, next).catch(next);
  };
};
