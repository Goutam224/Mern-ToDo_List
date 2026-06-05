const {MongoClient}=require('mongodb');

const url="mongodb://localhost:27017";
const client=new MongoClient(url);
const dbname="mern_todo";

async function dbconnection(){
  await client.connect();
 
  return await client.db(dbname);
}

module.exports= dbconnection;

