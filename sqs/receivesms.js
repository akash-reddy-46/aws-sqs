const { ReceiveMessageCommand, DeleteMessageCommand } = require("@aws-sdk/client-sqs");
const sqs = require("./sqs");

const queueUrl = "https://sqs.ap-south-2.amazonaws.com/352210140529/check-api";

async function receiveMessage() {
  const params = {
    QueueUrl: queueUrl,
    MaxNumberOfMessages: 1,
    WaitTimeSeconds: 10, 
  };

  try {
    const data = await sqs.send(new ReceiveMessageCommand(params));

    if (!data.Messages) {
      console.log("No messages available.");
      return;
    }

    for (const message of data.Messages) {
      console.log("Received:", message.Body);
      await sqs.send(
        new DeleteMessageCommand({
          QueueUrl: queueUrl,
          ReceiptHandle: message.ReceiptHandle,
        })
      );

      console.log("Message deleted.");
    }
  } catch (err) {
    console.error("Error receiving message:", err);
  }
}

receiveMessage();
