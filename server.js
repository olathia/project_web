var http = require("http");
var listBarang = require("./daftarBarang.json")
var server = http.createServer(function(req, res){
    let dataString = JSON.stringify(listBarang)
    let listBrg = JSON.parse(dataString);
    let data = "";
    listBrg.forEach(brg => {
        data += `<p> ${brg} </p>`;
    });
    
    let htmlSaya = `
    <html>
    <title>HTML Sederhana</title>
    <body>
        <h1>Nama saya Budi</h1>
        <p>${data}
    </body>
    </html>
    `;
    res.write(htmlSaya);
    res.end();


});

server.listen(7000);
console.log("Atif di port 7000")