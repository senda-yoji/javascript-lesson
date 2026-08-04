let nickame = 'ヨギ';
let age = 24;

console.log('私のニックネームは' + nickame + 'です。年齢は' + age + '歳です。');

const languages = ['JavaScript','PHP','Ruby','Python','Go'];


console.log(`私の好きな言語は${languages[0]}です。次は${languages[3]}を勉強してみたいです。`);

let user = {
  name: 'John',
  age: 26,
  bloodType: 'A',
  favorite: 'card',
};

console.log(user.age);

let playerList = [
  {
    name: 'John',
    age: 26,
    favorites: ['Card Game', 'Basket Ball', 'Programming'],
  },
  {
    name: 'Bob',
    age: 33,
    favorites: ['Tinder', 'The Legend of Zelda'],
  },
  {
    name: 'Michael',
    age: 22,
    favorites: ['Football', 'Smash Bros.'],
  },
];

console.log(playerList[1].favorites[1]);

console.log((playerList[0].age + playerList[1].age + playerList[2].age)/ 3);

function sayHello(){
console.log('hello');
}

sayHello();

let sayWorld = function (){
  console.log('world')
}

sayWorld();


user.birthday='2000-09-27';
user.sayHello= function(){
console.log('Hello!')
}

user.sayHello();

let calc = {};

calc.add = function(x,y){
  console.log(x+y);
}
calc.add(3,4);

calc.substract = function(x,y){
  console.log(x-y);
}
calc.substract(17,7)


calc.multiply = function(x,y){
  console.log(x*y)
}
calc.multiply(7,7);

calc.devide = function(x,y){

console.log(x/y)
}

calc.devide(25,5)

let reminder = function(x,y){
  console.log(x+'を'+y+'で割った余りは'+ x%y +'です')
}

reminder(5,3);

console.log(calc)

// function foo() {
//   let x = 1;
// }
// console.log(x);
// 関数の中でXを定義しているため、Xのスコープは関数の中のみであり、関数の外からは参照されないため。

let A = Math.round(10*Math.random());
console.log(A);

setTimeout(() => {
  console.log('Hello World!')
}, 3000);

function printName(firstName, formatter) {
  console.log(formatter(firstName));

}

const addIntro = (name) => '私の名前は' + name + 'です。';

 printName('千田',addIntro);

let num = -700

if(num > 0){
  console.log('num is greater than 0')
}
else if (num < 0){
  console.log('num is less than 0')
}
else if (num === 0){
  console.log('num is 0')
}

let numbers =  [];

for (i=0;i<100;i++) {
  numbers[i]=i
}

console.log(numbers);


let mixed = [4, '2', 5, '8', '9', 0, 1];


for (let c = 0;c < mixed.length;c++){
  if(typeof mixed[c] === 'number' && mixed[c]%2 === 0){
console.log('even')
  }
  else if(typeof mixed[c] === 'number' && mixed[c]%2 !== 0){
console.log('odd')
  }
else {
  console.log('not number')
}
}


