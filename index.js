console.log("Ghassan");

const userInputString = prompt(
    "Please enter your flavor",
"vanilla,vanilla,vanilla,strawberry,coffee,coffee"
)

const userInputStringArray = [
  "vanilla",
  "vanilla",
  "vanilla",
  "strawberry",
  "coffee",
  "coffee",
];

console.log(userInputStringArray);

const obj = {
  flavor: ["vanilla", "vanilla", "vanilla", "strawberry", "coffee", "coffee"],
};

console.log(obj);

const iceCream = (arr) => {
  const count = {};

  for (const flavors of userInputString) {
    if (count[flavors]) {
      count[flavors] += 1;
    } else {
      count[flavors] = 1;
    }
  }
  return count;
};

console.table(iceCream(userInputString));

const hadDups = (arr) => {
    const objA = {}
    for (const element of arr ) {
        if(element in objA) {
            return true
        }
        objA [element] = element
    }
    return false
}
console.log(hadDups(userInputString))
console.log(hadDups(["vanilla", "strawberry", "coffee"]))
