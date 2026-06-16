const os = require('os');

const platform = os.platform();
const arch = os.arch();
const hostname = os.hostname();
const userInfo = os.userInfo();

console.log('Platform: ' + platform);
console.log('Architecture: ' + arch);
console.log('Hostname: ' + hostname);
console.log('Username: ' + userInfo.username);