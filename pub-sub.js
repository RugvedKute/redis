// pub - sub
// publiser -> send -> channel  -> subscribe will consume

const redis = require("redis");

const client = redis.createClient({
  host: "localhost",
  port: "6379",
});

client.on("error", (error) => {
  console.log("Redis client error occured", error);
});

async function testAdditionalFeature() {
  await client.connect();
  // const subscriber = await client.duplicate();

  // await subscriber.connect();

  // await subscriber.subscribe("message-channel", (message, channel) => {
  //   console.log(`${message} ${channel}`);
  // });

  // await client.publish("message-channel", "Some random message");
  // await client.publish("message-channel", "Some random message 2");

  // await new Promise((resolve) => setTimeout(resolve, 1000));

  // await subscriber.unsubscribe("message-channel");

  // await subscriber.quit();

  // await client.quit();

  // pipelining & transcations

  const multiClient = client.multi();
  multiClient.set("transcation-1", "value1");
  multiClient.set("transcation-2", "value2");
  multiClient.get("transcation-1");
  multiClient.get("transcation-2");

  const result = await multiClient.exec();
  console.log(result);

  const pipeline = client.multi();
  for (let i = 0; i < 1000; i++) {
    pipeline.set(`Action ${i}`, `Value ${1}`);
  }

  const resulttwo = await pipeline.exec();
  console.log(resulttwo);
}
testAdditionalFeature();
