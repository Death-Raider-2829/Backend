const http = require('node:http') // forgot from here : (
const { Server } = require('node:http');
const { json } = require('node:stream/consumers');

const host = '127.0.0.1'

// Server.listen(host, (req,res) =>{ \\ Initially written
//     req.send("Port is listening");
// })

const notes = [
    "Note 1", "Note 2", "Note 3"
];

const server = http.createServer((req, res) => {// Forgot this as well
    const url = req.url; // I do know there is a req.url... sent with the body
    //const body = JSON.parse(req.on('end')) // Ik the body sent over the browser is plain text. We have to convert it to JSON


    if(url === '/health'){
        res.statusCode = 200 // Had to see the syntax. Although ik 100 is information. 200 is ok or success. 300 is redirection. 400 is error and 500 is client server side error. When I mean numbers I mean ranges.
        res.writeHead(200, {
            'content-type' : 'application/json'
        }) // Did not know this as well.
        res.end();
    }

    else if(url === '/notes'){

        res.end(JSON.stringify(notes)); // As said earlier data is sent over as a string.
    }

    // Do not know the last post request as well
})

server.listen(3000, host, () => { // This as well forgotten
    console.log(`Server is Listening at port ${3000}`);
})