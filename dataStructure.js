const redis = require("redis");

const client = redis.createClient({
  host: "localhost",
  port: "6379",
});

client.on("error", (error) => {
  console.log("Redis client error occured", error);
});

async function testDatastructure() {
  try {
    await client.connect();

    // String
    // MSET, MGET for bulk string insertion

    await client.MSET([
      "user:name",
      "rugved",
      "user:email",
      "rugved@gmail.com",
      "user:country",
      "India",
      "user:age",
      "60",
    ]);

    const [name, email, country, age] = await client.MGET([
      "user:name",
      "user:email",
      "user:country",
      "user:age",
    ]);

    console.log(name, email, country, age);

    // List
    // LPUSH RPUSH LPOP LPOP LRANGE
    // await client.lPush("notes", ["note1", "note2", "note3"]);
    // await client.lPop("notes");
    // console.log(await client.lRange("notes", 0, -1));

    // Sets -> SADD, SMEMBERS, SISMEMEBER, SREM

    // await client.sAdd("user:nickname", ["john", "arun", "varun"]);
    // console.log(await client.sMembers("user:nickname"));

    // Sorted sets -> ZADD, ZRANGE, ZRANK, ZREM
    await client.zAdd("cart", [
      {
        score: 100,
        value: "Cart 1",
      },
      {
        score: 50,
        value: "Cart 2",
      },
      {
        score: 150,
        value: "Cart 3",
      },
    ]);
    // console.log(await client.zRange("cart", 0, -1));
    console.log(await client.ZRANGE_WITHSCORES("cart", 0, -1));
  } catch (error) {
    console.error(error);
  } finally {
    client.quit();
  }
}

testDatastructure();
