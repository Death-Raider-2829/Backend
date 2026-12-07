import { isKeyObject, isNumberObject } from 'node:util/types';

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
        "text" : "Note 1"
    },
    
    {
        "id" : "2",
        "text" : "Note 2"
    },
    {
        "id" : "3",
        "text" : "Note 3"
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
        res.end(JSON.stringify({'status' : 'Ok'}));
    }

    else if(url === '/notes'){ // Got This much now
        if(req.method === 'GET'){// req.method() gets the HTTP method used and returns it as a String. It is not a function but a property of req object
            res.writeHead(200, {
                'content-type' : 'application/json'
            })
            res.end(JSON.stringify(notes));
        }

        else if(req.method === 'POST'){
            let str = "";
                req.on('data', (data) => { // req.on is an event handler.... 'data' triggers req.on whenever data is sent and 'end' triggers req.on at the end of said data parsing
                    try{
                        str += data;
                    }
                    catch(error){
                        console.error(error);
                    }
                }).on('end', () => {
                    try{
                        if(str === "") throw new Error("No data is Sent!");
                        
                        let sentData = JSON.parse(str);

                        if(sentData.text == undefined) throw new Error("Data structuring is wrong");
                        if(Object.keys(sentData).length != 1) throw new Error("Data sent has more fields than Expected");
                        if(isNumberObject(sentData) || isKeyObject(sentData)) throw new Error("Data is not in desired format");
                        
                        notes.push({
                            "id" : notes.length,
                            "text" : sentData.text
                        });
                        res.writeHead(201,{
                            "content-type" : "application/json"
                        });
                        res.end(JSON.stringify('Push Successful')); // Whenever ending a response with some message or data always stringify it.
                    }
                    catch(error){
                        res.writeHead(400, {
                            "content-type" : "application/json"
                        });
                        res.end(JSON.stringify({"Error" : `${error}`}))
                        console.log(`Error : ${error}`);

                    }
                })
        }
    }

    else{
        res.writeHead(404, {
            "content-type" : "application/json"
        });
        res.end(JSON.stringify({"Error" : "Not Found"}))
        { // Is this Server Side Rendering?
            <>
            <h1>Page Not Found</h1>
            </>
        }
    }
    // Do not know the last post request as well
})

server.listen(3000, host, () => { // This as well forgotten
    console.log(`Server is Listening at port ${3000}`);
})