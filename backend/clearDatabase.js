require('dotenv').config();
const mongoose = require('mongoose');

async function clear() {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/mydb';
  console.log('Connecting to', uri);
  await mongoose.connect(uri, { });
  const db = mongoose.connection.db;
  try {
    const collections = await db.listCollections().toArray();
    if (!collections.length) {
      console.log('No collections found. Nothing to clear.');
      return;
    }
    console.log('Found collections:', collections.map(c=>c.name).join(', '));

    // Collections to clear - adjust as necessary
    const toClear = ['users','products','orders','activities'];

    for (const name of toClear) {
      const exists = collections.some(c => c.name === name);
      if (exists) {
        console.log(`Clearing collection: ${name}`);
        await db.collection(name).deleteMany({});
        console.log(`Cleared ${name}`);
      } else {
        console.log(`Collection not found (skipping): ${name}`);
      }
    }

    console.log('\n✅ Database cleared for collections:', toClear.join(', '));
    console.log('Note: server may re-create a default admin at next start if that bootstrap exists.');
  } catch (err) {
    console.error('Error while clearing database:', err);
  } finally {
    await mongoose.connection.close();
    console.log('Connection closed');
    process.exit(0);
  }
}

clear();
