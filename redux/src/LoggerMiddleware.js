

export const loggerMiddleware = store => next => action => {
  console.log("Dispatching:", action);
  const result = next(action);
  console.log("Next State:", store.getState());
  return result;
};


// how to add the middleware in the redux== check store.js


