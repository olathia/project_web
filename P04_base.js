var http = require("http");
//require data json
var nimGanjil = require("./nimGanjil.JSON");
var nimGenap = require("./nimGenap.JSON");
//buat penanda indeks
 
//parsing data json agar dapat digunakan
var server = http.createServer(function(req, res){
    let dataString = JSON.stringify(nimGanjil);
    let nimGanjil = JSON.stringify(nimGanjil);
    let dataString2 = JSON.stringify(nimGenap);
    let nimGenap = JSON.stringify(nimGenap);
   
     
    let data = "";
 
   
   
    if (req.url !== "/") {
        res.statusCode = 204;
        return res.end();
    }
 
    res.write(
    `
    <html>
    <title>${barang.nama_barang}</title>
    <body>
    <table border="1" cellpadding="6">
        <tr>
            <th>Detail Barang</th>
        </tr>
        <tr><td>${nama_barang}</td></tr>
        <tr><td>${Jumlah_Barang}</td></tr>
        <tr><td>${Harga_Barang}</td></tr>
    </table>
    </body>
    </html>
    `);
    res.end();
});
var port = "9000";
server.listen(port);
console.log(`Berjalan di ${port}`)
 