const http = require('node:http') // forgot from here : (
const { Server } = require('node:http');
const { json } = require('node:stream/consumers');

const host = '127.0.0.0'

// Server.listen(host, (req,res) =>{ \\ Initially written
//     req.send("Port is listening");
// })

const server = http.createServer((req, res) => {// Forgot this as well
    const url = req.url; // I do know there is a req.url... sent with the body
    const body = JSON.parse(req.body) // Ik the body sent over the browser is plain text. We have to convert it to JSON

    const notes = [
        "Note 1", "Note 2", "Note 3"
    ];

    if(url === '/health'){
        res.statusCode = 200 // Had to see the syntax. Although ik 100 is information. 200 is ok or success. 300 is redirection. 400 is error and 500 is client server side error. When I mean numbers I mean ranges.
        res.setHeader('status', 'Ok') // Did not know this as well.
    }

    else if(url === '/notes'){
        res.send(JSON.stringify(notes)); // As said earlier data is sent over as a string.
    }

    // Do not know the last post request as well
})

server.listen(3000, host, () => { // This as well forgotten
    console.log(`Server is Listening at port ${3000}`);
})