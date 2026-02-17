
const net = require('net');

const client = new net.Socket();

client.connect(6379, '127.0.0.1', () => {
    console.log('Connected');
    // PING
    client.write('*1\r\n$4\r\nPING\r\n');
    // SET foo bar
    client.write('*3\r\n$3\r\nSET\r\n$3\r\nfoo\r\n$3\r\nbar\r\n');
    // GET foo
    client.write('*2\r\n$3\r\nGET\r\n$3\r\nfoo\r\n');
    // DEL foo
    client.write('*2\r\n$3\r\nDEL\r\n$3\r\nfoo\r\n');
});

client.on('data', (data) => {
    console.log('Received: ' + JSON.stringify(data.toString()));
});

client.on('close', () => {
    console.log('Connection closed');
});

setTimeout(() => {
    client.end();
}, 1000);
