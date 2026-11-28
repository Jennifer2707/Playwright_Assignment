// Example 1. Length of the Last Word (Using Split)

function lastWordLength(s) {
    let words = s.split(" ");
    let lastWord = words[words.length - 1];

    return lastWord.length;
}

console.log(lastWordLength("Hello World"));

// Example 1. Length of the Last Word (Using Trim)

function lastWordLength(s) {
    let trimmedString = s.trim();
    let words = trimmedString.split(" ");
    let lastWord = words[words.length - 1];
    let length = lastWord.length;

    return length;
}

console.log(lastWordLength(" fly me to the moon "));

// Example Check Whether Two Strings Are Anagrams

function isAnagram(str1, str2) {

    let firstString = str1.replaceAll(" ", "").toLowerCase();
    let secondString = str2.replaceAll(" ", "").toLowerCase();

    let sortedString1 = firstString.split("").sort().join("");
    let sortedString2 = secondString.split("").sort().join("");

    return sortedString1 === sortedString2;
}

console.log(isAnagram("listen", "silent"));
console.log(isAnagram("hello", "world"));