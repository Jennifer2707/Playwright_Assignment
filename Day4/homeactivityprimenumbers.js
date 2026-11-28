// Print PrimeNUmbers till 100

function PrimeNumbers() {

    console.log("Prime numbers from 1 to 100:");

    for (let i = 1; i <= 100; i++) {

        let isPrime = true;

        if (i < 2) {
            isPrime = false;
        }

        for (let j = 2; j < i; j++) {

            if (i % j === 0) {
                isPrime = false;
                break;
            }
        }
        if (isPrime) {
            console.log(i);
        }
    }
}

PrimeNumbers();