const { Kafka } = require('kafkajs');
const logger = require('./logger');

const kafka = new Kafka({
  clientId: 'wandora',
  brokers: (process.env.KAFKA_BROKERS || 'localhost:9092').split(','),
});

const producer = kafka.producer();
const consumer = kafka.consumer({ groupId: 'wandora-group' });

const connectKafka = async () => {
  try {
    await producer.connect();
    await consumer.connect();
    logger.info('Kafka connected');
  } catch (error) {
    logger.warn('Kafka not available, running without event streaming:', error.message);
  }
};

const publishEvent = async (topic, message) => {
  try {
    await producer.send({ topic, messages: [{ value: JSON.stringify(message) }] });
  } catch (error) {
    logger.error(`Failed to publish event to ${topic}:`, error.message);
  }
};

const subscribeToTopic = async (topic, handler) => {
  try {
    await consumer.subscribe({ topic, fromBeginning: false });
    await consumer.run({ eachMessage: async ({ message }) => handler(JSON.parse(message.value.toString())) });
  } catch (error) {
    logger.error(`Failed to subscribe to ${topic}:`, error.message);
  }
};

module.exports = { connectKafka, publishEvent, subscribeToTopic };
