import redis from '../redis/conn.js';
import opensearchClient from '../opensearch/conn.js';
import {sendSlackAlert} from "./../services/slack/slackAlerts.js"
import { sendMailRedisFailureMailAlert } from '../services/mailings/redisMails.js';
import { dbFailureMailReceivers, openSearchFailureMailReceivers, redisFailureMailReceivers } from '../configs/mailReceivers.js';
import { sendMailOpenSearchFailureAlert } from '../services/mailings/openSearchMails.js';
import { sendMailDBFailureAlert } from '../services/mailings/dbMails.js';
import db, { syncDb, connectDb } from '../database/conn.js';

export const initServices = async () => {
  // === Redis Ping ===
  try {
    await redis.ping();
    console.log('✅ Redis connection verified via ping');
  } catch (err) {
    console.error('❌ Redis initial ping failed:', err.message);
    await sendMailRedisFailureMailAlert({
      to: redisFailureMailReceivers,
      errorMessage: err.message,
      host: process.env.REDIS_HOST,
    });
    await sendSlackAlert({
      service: 'Redis',
      message: `❌ Redis initial connection failed: ${err.message}`,
    });
  }

  // === OpenSearch Health Check ===
  try {
    const health = await opensearchClient.cluster.health();
    console.log('✅ OpenSearch cluster status:', health.body.status);
  } catch (err) {
    console.error('❌ OpenSearch health check failed:', err.message);
    // await sendMailOpenSearchFailureAlert({
    //   to: openSearchFailureMailReceivers,
    //   errorMessage: err.message,
    //   host: process.env.OPENSEARCH_URL,
    // });
    const reposne = await sendSlackAlert({
      service: 'OpenSearch',
      message: `❌ OpenSearch connection failed: ${err.message}`,
    });
    console.log("response === ", reposne);
    
  }

    // === Sequelize (Database) Check ===
    try {
      await connectDb();
      await syncDb();
      console.log('✅ Database connected and synced.');
    } catch (err) {
      await sendMailDBFailureAlert({
        to: dbFailureMailReceivers,
        errorMessage: err.message,
        dbHost: process.env.DB_HOST,
        dbDialect: process.env.DB_DIALECT,
        dbName: process.env.DB_NAME,
      });
      await sendSlackAlert('Database connection failed', err.message);
      console.error('❌ Database connection failed:', err.message);
    }

    // try {
    //   await db.sequelize.authenticate();
    //   await syncDb(); // Optional: creates tables
    //   console.log('✅ Database connected and synced.');
    // } catch (err) {
    //   await sendMailDBFailureAlert({to: dbFailureMailReceivers, errorMessage: err.message,  dbHost: process.env.DB_HOST,
    //     dbDialect: process.env.DB_DIALECT,
    //     dbName: process.env.DB_NAME,});
    //   await sendSlackAlert('Database connection failed', err.message);
  
    //   console.error('❌ Database connection failed:', err.message);
    // }

};
