const http = require('node:http') // forgot from here : (
const { Server } = require('node:http');
const { json } = require('node:stream/consumers');

const host = '127.0.0.1'

// Server.listen(host, (req,res) =>{ \\ Initially written
//     req.send("Port is listening");
// })

const notes = [
    {
        "id" : "1",
        "desc" : "Note 1"
    },
    
    {
        "id" : "2",
        "desc" : "Note 2"
    },
    {
        "id" : "3",
        "desc" : "Note 3"
    },
];

const server = http.createServer((req, res) => {// Forgot this as well
    const url = req.url; // I do know there is a req.url... sent with the body
    //const body = JSON.parse(req.on('end')) // Ik the body sent over the browser is plain text. We have to convert it to JSON


    if(url === '/health'){
        // Had to see the syntax. Although ik 100 is information. 200 is ok or success. 300 is redirection. 400 is error and 500 is client server side error. When I mean numbers I mean ranges.
        res.writeHead(200, {
            'content-type' : 'application/json'
        }) // Did not know this as well.
        res.end({'status' : 'Ok'});
    }

    else if(url === '/notes'){ // Got This much now
        if(req.method(http.get) == true){
            res.writeHead(200, {
                'content-type' : 'json/application'
            })
            res.end({'status' : 'Ok'});
        }

        else{
            try{
                req.on('data', () => {

                }).on('end', () => {

                })
            }
            catch(error){
                res.setHeader(400);
                console.log(`Error : ${error}`)
            }
        }
    }

    else{
        res.setHeader(401);
    }
    // Do not know the last post request as well
})

server.listen(3000, host, () => { // This as well forgotten
    console.log(`Server is Listening at port ${3000}`);
})