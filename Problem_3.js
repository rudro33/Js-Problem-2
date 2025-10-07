var pr = "Programming";
var count = 0;

for (var i = 0; i < pr.length; i++) {
    var cha = pr[i].toLowerCase();
    if (cha == 'a' || cha == 'e' || cha == 'i' || cha == 'o' || cha == 'u') {
        count++;
    }
}

console.log("Vowels: " + count);
