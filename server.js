


const  http = require('http');
const server=http.createServer(function(req,res){
    res.write('<h1> bonjour tout le monde notre serveur est déjà disponible pour aujourd\hui </h1>'); 
    res.end();
    });
    server.listen(50001, err=>{
        err? console.log(err): console.log('server is running on port 50001')
    
}); 
