var nam = "banana";
var charToFind = "a";
var count = 0;

for (var i = 0; i < nam.length; i++) {
    if (nam[i] == charToFind) {
        count++;
    }
}

console.log(charToFind + " appears " + count + " times");
