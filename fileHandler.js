

const fs = require('fs'); 

//create a file

fs.writeFile('exemple.txt', 'this is an exemple of  content file.', err=>{
    if (err) {console.log(err)}
    else{
        console.log('la creation is don')
    }
})


// Rename a file 
fs.rename('example.txt', 'test.txt', err=>{
    err? console.log(err): console.log('file renamde')
})

 


//append 

fs.appendFile('test.txt', '\n ajout done', err=>{
    err? console.log(err) : console.log('file appended')
})

module.exports = fileHandler;
