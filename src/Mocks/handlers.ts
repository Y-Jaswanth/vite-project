
import { http, HttpResponse } from "msw";

let notificationId = 0;

export const handlers = [
  http.get("https://api.example.com/notifications", () => {
    notificationId++;
    const newNotification = {
      id: notificationId,
      title: "🔔 New Notification",
      message: `Message #${notificationId} received at ${new Date().toLocaleTimeString()}`,
    };

    return HttpResponse.json([newNotification], { status: 200 });
  }),
];


