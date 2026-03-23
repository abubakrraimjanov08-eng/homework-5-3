

const user = {
  id: 1,
  name: 'Айнура',
  age: 22,
  city: 'Bishkek',
  skills: ['JS', 'HTML', 'CSS'],
};

const numbers = [10, 20, 30, 40, 50];

const { name: username, age, city, skills } = user;

console.log('username:', username);
console.log('age:', age);
console.log('city:', city);
console.log('skills:', skills);

const { isAdmin = false } = user;
console.log('isAdmin:', isAdmin);

const { name, ...restUser } = user;

console.log('name:', name);
console.log('restUser:', restUser);

const [first, second, ...others] = numbers;

console.log('first:', first);
console.log('second:', second);
console.log('others:', others);

const updatedUser = {
  ...user,
  city: 'Osh',
  status: 'active',
};

console.log('updatedUser:', updatedUser);



function sumAll(...nums) {
  return nums.reduce((sum, num) => sum + num, 0);
}

console.log('sumAll(1,2,3):', sumAll(1, 2, 3));
console.log('sumAll(5,10,15,20):', sumAll(5, 10, 15, 20));


const a = [1, 2, 3];
const b = [4, 5];
const c = [6, 7, 8];

const allNumbers = [...a, ...b, ...c];

console.log('allNumbers:', allNumbers);


function printUser({ name, age, city }) {
  console.log(`Имя: ${name}, Возраст: ${age}, Город: ${city}`);
}

const person = {
  name: 'Timur',
  age: 25,
  city: 'Bishkek',
};

printUser(person);


function updateProduct(product, changes) {
  return {
    ...product,
    ...changes,
  };
}

const product = {
  id: 1,
  title: 'iPhone',
  price: 500,
  currency: 'USD',
};

const changes = {
  price: 450,
  currency: 'EUR',
};

const updated = updateProduct(product, changes);

console.log('updated product:', updated);