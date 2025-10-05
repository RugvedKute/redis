const redis = require("redis");

const client = redis.createClient({
  host: "localhost",
  port: "6379",
});

client.on("error", (error) => {
  console.log("Redis client error occured", error);
});

async function testRedisConnection() {
  try {
    await client.connect();

    await client.set("name", "Rugved");
    const extractValue = await client.get("name");
    console.log(extractValue);

    await client.set("count", 100);
    await client.decr("count");
    await client.decr("count");
    await client.decr("count");
    await client.decr("count");
    await client.decr("count");
    console.log(await client.get("count"));
    console.log("Connected to redis");
  } catch (err) {
    console.error(err);
  } finally {
    await client.quit();
  }
}

testRedisConnection();
