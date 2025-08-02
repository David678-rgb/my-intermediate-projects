const cart = {
    items: [],
    addItem(item) {
        this.items.push(item);
    },
    removeItem(item) {
        this.items = this.items.filter(i => i !== item);
    },
    getTotal() {
        return this.items.reduce((total, item) => total + item.price, 0);
    }
};
console.log(cart);


//Reverse an array without using .reverse()
function reverseArray(arr) {
    const reversed = [];
    for (let i = arr.length - 1; i >= 0; i--) {
        reversed.push(arr[i]);
    }
    return reversed;
}
console.log(reverseArray([1, 2, 3, 4, 5]));

//FizzBuzz with Array
function fizzBuzzArray(n) {
    return Array.from({ length: n }, (_, i) => {
        const num = i + 1;
        if (num % 3 === 0 && num % 5 === 0) return 'FizzBuzz';
        if (num % 3 === 0) return 'Fizz';
        if (num % 5 === 0) return 'Buzz';
        return num;
    });
}
console.log(fizzBuzzArray(15));
