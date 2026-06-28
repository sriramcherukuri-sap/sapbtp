const cds = require("@sap/cds");

const {Books} =  cds.entities 


module.exports = srv => {
    
    //this will provide the all the Sql queries
    const db = cds.db;

    //READ : GET
    //CREATE : POST
    //UPDATE : PUT OR PATCH
    //DELETE : DELETE

    //READ
    srv.on('READ','Bookset', async (req,resp)=>{
        results = []
       results   =  await db.run([
            SELECT.from(Books).where({ID:req.data.ID})
        ])
       return results
    })

    //Before
    srv.before('CREATE','Bookset',req=>{
        console.log("Before handler executed");
        if(req.data.price < 0)  req.error(400,'price cannot be negative');   
    })

    //CREATE
    srv.on('CREATE','Bookset',async(req,resp)=>{
        results = []
        results = await db.run([
            INSERT.into(Books).entries(req.data)
        ])
        .then((resolve,reject)=>{
           if(resolve){
            return req.data;
           }else{
            return req.error(400, "Failed to Insert Data")
           }
        })
        .catch((err)=>{
            return req.error(500, "Server Down ,  Try Again Later" + err.toString())
        })
        return results
    })


    //UPDATE
    srv.on('UPDATE','Bookset',async(req,resp)=>{
        results = []
        results = await db.run([
            UPDATE(Books).set(req.data).where({ID:req.data.ID})
        ])
        .then((resolve,reject)=>{
              if(resolve){
                return req.data;
                }else{
                    return req.error(400, "Failed to Update Data")
                }
        })
        .catch((err)=>{
            return req.error(500, "Server Down ,  Try Again Later" + err.toString())
        })
         return results
     })

     srv.after('UPDATE','Bookset',(data)=>{
        console.log(`Books Updated ${data.ID}`)
     })
   
     //DELETE
     srv.on('DELETE','Bookset',async (req,resp)=>{
           
            return await db.run(
                DELETE.from(Books).where({ID:req.data.ID})
            )        
           
     })
}

