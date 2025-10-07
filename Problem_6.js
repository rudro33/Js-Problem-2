var mad = "madam";
var reversed = "";

for (var i = mad.length - 1; i >= 0; i--) {
    reversed += mad[i];
}

if (mad == reversed) {
    console.log("Palindrome");
} else {
    console.log("Not Palindrome");
}
