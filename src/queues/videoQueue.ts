import { Queue } from "bullmq";

const videoQueue = new Queue("video-processing", {
  connection: { host: "127.0.0.1", port: 6379 },
});

export default videoQueue;
