// redisClient.js
const { createClient } = require('redis');

const redisClient = createClient({
  url: process.env.REDIS_URL,
});

redisClient.on('error', (err) => {
  console.error('Redis Error:', err);
});

(async () => {
  await redisClient.connect();
  console.log("Redis Connected Successfully");
})();

module.exports = redisClient;
// import { createClient } from 'redis';


// // Error handling
// redisClient.on('error', (err) => {
//   console.error('Redis Client Error:', err);
// });

// // Connect function (better practice)
// export const connectRedis = async () => {
//   try {
//     await redisClient.connect();
//     console.log("✅ Redis Connected Successfully");
//   } catch (err) {
//     console.error("❌ Redis Connection Failed:", err);
//   }
// };

// connectRedis();

// export default redisClient;