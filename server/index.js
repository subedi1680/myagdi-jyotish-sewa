import 'dotenv/config';
import express from 'express';
import {MongoClient} from 'mongodb';
import {fileURLToPath} from 'node:url';
import {validate} from './validation.js';
const app=express();app.disable('x-powered-by');app.use(express.json({limit:'12kb'}));let collection,client;
if(process.env.MONGODB_URI){client=new MongoClient(process.env.MONGODB_URI);await client.connect();collection=client.db(process.env.MONGODB_DB||'myagdi_jyotish').collection('consultations');await collection.createIndex({createdAt:1},{expireAfterSeconds:60*60*24*90});}
app.get('/api/health',(_,res)=>res.json({ok:true,storage:collection?'mongodb':'email'}));
const attempts=new Map();setInterval(()=>{const now=Date.now();for(const[k,v]of attempts)if(now-v.start>3600000)attempts.delete(k);},60000).unref();
app.post('/api/consultations',async(req,res,next)=>{const key=req.ip,now=Date.now();let a=attempts.get(key);if(!a||now-a.start>3600000){a={start:now,count:0};attempts.set(key,a);}if(++a.count>10)return res.status(429).json({error:'Too many enquiries. Please call the practice.'});const result=validate(req.body);if(result.error)return res.status(400).json(result);if(!collection)return res.json({mode:'email'});try{await collection.insertOne({...result.data,createdAt:new Date(),status:'new'});res.status(201).json({mode:'stored'});}catch(error){next(error);}});
const dist=fileURLToPath(new URL('../dist/',import.meta.url));app.use(express.static(dist));
app.use((req,res,next)=>{
  if(req.method !== 'GET' && req.method !== 'HEAD') return next();
  res.status(404).sendFile('404.html',{root:dist});
});
app.use((err,req,res,next)=>{console.error(err.message);res.status(err.status===413?413:500).json({error:'Unable to process this enquiry. Please call or email the practice.'});});
const server=app.listen(process.env.PORT||3001,'127.0.0.1',()=>console.log('Local: http://127.0.0.1:'+(process.env.PORT||3001)));process.on('SIGTERM',()=>server.close(async()=>{await client?.close();process.exit(0);}));
