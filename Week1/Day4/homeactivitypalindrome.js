// Example 1. Reverese a string

function reverseString(str) {

    let characters = str.split("");

    let reversed = "";

    for (let i = characters.length - 1; i >= 0; i--) {

       
        reversed = reversed + characters[i];
    }

    return reversed;
}

console.log(reverseString("madam"));
console.log(reverseString("javascript"));

// Example 2. Palindrome

function isPalindrome(str) {
    let characters = str.split("");
    let reversedString = "";

    for (let i = characters.length - 1; i >= 0; i--) {
        reversedString = reversedString + characters[i];
    }

    if (str === reversedString) {
        return true;
    } else {
        return false;
    }
}

console.log(isPalindrome("madam"));
console.log(isPalindrome("hello"));
console.log(isPalindrome("level"));