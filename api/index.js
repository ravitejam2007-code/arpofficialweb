import entry from "../dist/server/server.js";

export default {
  async fetch(request) {
    return entry.fetch(request);
  },
};
