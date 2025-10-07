var str = "abc123xyz45";
var count = 0;

for (var i = 0; i < str.length; i++) {
    if (str[i] >= '0' && str[i] <= '9') {
        count++;
    }
}

console.log("Digits: " + count);
