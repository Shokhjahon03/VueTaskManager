export default {
  install(app, options) {
    const prefix = options?.prefix || "[LOG]";
    const log = (msg) => {
      console.log(prefix, msg);
    };
    app.provide("log", log);
  },
};
