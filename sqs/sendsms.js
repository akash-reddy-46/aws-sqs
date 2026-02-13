const { SendMessageCommand } = require("@aws-sdk/client-sqs");
const sqs = require("./sqs");

const queueUrl = "https://sqs.ap-south-2.amazonaws.com/352210140529/check-api";

async function sendMessage() {
  const params = {
    QueueUrl: queueUrl,
    MessageBody: JSON.stringify({
      orderId: 123,
      product: "Laptop",
    }),
  };

  try {
    const data = await sqs.send(new SendMessageCommand(params));
    console.log("Message sent:", data.MessageId);
  } catch (err) {
    console.error("Error sending message:", err);
  }
}

sendMessage();
