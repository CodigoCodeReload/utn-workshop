const { MongoClient } = require('mongodb');
const { ObjectId } = require('mongodb');
const moment = require('moment-timezone');

// Configuración de MongoDB (ejemplo, debería ser configurable)
const DB_URL = process.env.DB_URL || 'mongodb://localhost:27017';
const DB_NAME = 'car_service';
const COLLECTION_NAME = 'appointments';
const TIMEZONE = 'America/Mexico_City';

let db;

async function connectDB() {
  if (db) return db;
  const client = new MongoClient(DB_URL);
  await client.connect();
  db = client.db(DB_NAME);
  console.log('Conectado a la base de datos MongoDB');
  return db;
}

async function getCollection() {
  const database = await connectDB();
  return database.collection(COLLECTION_NAME);
}

async function create(appointment) {
  const collection = await getCollection();
  const result = await collection.insertOne(appointment);
  return { ...appointment, _id: result.insertedId };
}

async function findById(id) {
  const collection = await getCollection();
  return collection.findOne({ _id: new ObjectId(id) });
}

async function findByTrackingCode(trackingCode) {
  const collection = await getCollection();
  return collection.findOne({ trackingCode });
}

async function findAppointmentsByDateTime(dateTime) {
  const collection = await getCollection();
  // Asegurarse de que la comparación se haga en UTC si la base de datos almacena en UTC
  // O que las fechas se manejen consistentemente con la zona horaria
  const startOfDay = moment.tz(dateTime, TIMEZONE).startOf('hour').toDate();
  const endOfDay = moment.tz(dateTime, TIMEZONE).endOf('hour').toDate();
  return collection.find({
    date: {
      $gte: startOfDay,
      $lt: endOfDay
    }
  }).toArray();
}

async function findAppointmentsByDate(date) {
  const collection = await getCollection();
  const startOfDay = moment.tz(date, TIMEZONE).startOf('day').toDate();
  const endOfDay = moment.tz(date, TIMEZONE).endOf('day').toDate();
  return collection.find({
    date: {
      $gte: startOfDay,
      $lt: endOfDay
    }
  }).toArray();
}

async function update(id, appointmentData) {
    const collection = await getCollection();
    const result = await collection.updateOne({ _id: new ObjectId(id) }, { $set: appointmentData });
    return result.modifiedCount;
}

module.exports = {
  connectDB,
  create,
  findById,
  findByTrackingCode,
  findAppointmentsByDateTime,
  findAppointmentsByDate,
  update
};
