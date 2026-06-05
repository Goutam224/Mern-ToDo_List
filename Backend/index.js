const express=require('express');
const dbconnect=require('./dbconfig.js');
const app=express();
const cors=require('cors');
const { ObjectId } = require('mongodb');
const jwt=require('jsonwebtoken');
const cookieparser=require('cookie-parser');

app.use(express.json());
app.use(cors({
   origin:'http://localhost:5173',
   credentials:true
}));
app.use(cookieparser());

app.post('/addtask',verifyJWT,async(req,res)=>{
     const db=await dbconnect();
     const collection=await db.collection('todo');
     const result=await collection.insertOne(req.body);
     if(result){
        res.send({
            message:"Task is Successfully Added",
            status:"true",
            result
        })
     }else{
        res.send("Task is not Added");
     }
})


app.get('/gettasks',verifyJWT,async(req,res)=>{
     const db=await dbconnect();
   //   console.log("cookies",req.cookies);

     const collection=await db.collection('todo');
     const result=await collection.find().toArray();
     if(result){
        res.send({
            message:"Tasks List Fetched Successfully",
            status:"true",
            result
        })
     }else{
        res.send("Tasks List Not Fetched");
     }
})


function verifyJWT(req,res,next){
const token=req.cookies['token'];
jwt.verify(token,'123456',(err,decodedtoken)=>{
if(err){
   res.send({
      status:false,
      message:"Token not verified"
   })
}
   //  console.log(decodedtoken);
    next();
})
}

app.delete('/delete/:id',verifyJWT,async(req,res)=>{
     const db=await dbconnect();
     const id=req.params.id;
     const collection=await db.collection('todo');
     const result=await collection.deleteOne({_id:new ObjectId(id)});
     if(result){
        res.send({
            message:"Task Deleted Successfully",
            status:"true",
            result
        })
     }else{
        res.send("Something Went Wrong");
     }
})

app.delete('/delete-multiple', verifyJWT,async (req, res) => {
  const db = await dbconnect();

  const ids = req.body.ids;

  const collection = db.collection('todo');

  const result = await collection.deleteMany({
    _id: {
      $in: ids.map((id) => new ObjectId(id))
    }
  });

  if (result) {
    res.send({
      message: "Tasks Deleted Successfully",
      status: true,
      result
    });
  } else {
    res.send("Something Went Wrong");
  }
});

app.get('/update/:id',verifyJWT,async(req,res)=>{
     const db=await dbconnect();
     const id=req.params.id;
     const collection=await db.collection('todo');
     const result=await collection.findOne({_id:new ObjectId(id)});
     if(result){
        res.send({
            message:"Task Updated Successfully",
            status:"true",
            result
        })
     }else{
        res.send("Something Went Wrong");
     }
})

app.put('/update', verifyJWT,async(req,res)=>{
     const db=await dbconnect();
     const collection=await db.collection('todo');
     const {_id,...fields}=req.body;
     const update={$set:fields};
     const result=await collection.updateOne({_id:new ObjectId(_id)},update);
     if(result){
        res.send({
            message:"Task Updated Successfully",
            status:"true",
            result
        })
     }else{
        res.send("Something Went Wrong");
     }
})


app.post('/signup',async(req,res)=>{
   const userdata=req.body;
   if(userdata.email && userdata.password){
      const db=await dbconnect();
      const collection=await db.collection('users');
      const result=await collection.insertOne(userdata);
      if(result){
   jwt.sign(userdata,"123456",{expiresIn:'5d'},(error,token)=>{
      res.send({
         status:true,
         message:"Sign Up Successfully",
         token
      })
   })
      }
 
   }else{
            res.send({
         status:false,
         message:"Not Signed up something went wrong",
      })
   }
})


app.post('/login',async(req,res)=>{
   const userdata=req.body;
   if(userdata.email && userdata.password){
      const db=await dbconnect();
      const collection=await db.collection('users');
      const result=await collection.findOne({email:userdata.email,password:userdata.password});
      if(result){
   jwt.sign(userdata,"123456",{expiresIn:'5d'},(error,token)=>{
      res.send({
         status:true,
         message:"Logged in Successfully",
         token
      })
   })
      }else{
                     res.send({
         status:false,
         message:"User Not Found",
      })
   }
   }else{
            res.send({
         status:false,
         message:"Not Logged in something went wrong",
      })
   }
})


app.get('/',(req,res)=>{
    res.send({
    message:"Get Route ApI",
    status:"True",
    })
})

app.listen(3200,()=>
{
    console.log("Running on port 3200");
});