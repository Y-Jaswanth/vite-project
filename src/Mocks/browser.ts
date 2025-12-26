

import { setupWorker } from "msw/browser";
import { handlers } from "./handlers";

// Initialize the Service Worker
export const worker = setupWorker(...handlers);


