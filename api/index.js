import { createServerEntry } from "../dist/server/server.js";
import entry from "../dist/server/server.js";

export default createServerEntry({
  fetch: async (...args) => {
    return entry.fetch(...args);
  },
});

