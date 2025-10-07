var str = "Hello";
var result = "";

for (var i = 0; i < str.length; i++) {
    var ch = str[i].toLowerCase();
    if (ch != 'a' && ch != 'e' && ch != 'i' && ch != 'o' && ch != 'u') {
        result += str[i];
    }
}

console.log(result);
