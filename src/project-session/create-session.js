module.exports = {
  createSession: () => {
    const SessionManager = require("./inventorysystem-session");
    return new SessionManager();
  },
};
