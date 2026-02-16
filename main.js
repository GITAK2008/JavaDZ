//Операторы нулевого слияния и присваивания
//#1
alert(undefined ?? NaN ?? null ?? "" ?? " ");
//Ответ: NaN

//#2
let city = null;
city ??= "Берлин";
city ??= null;
city ??= "Кёльн";
city ??= "Гамбург";
alert(city);
//Ответ: Берлин

//#3
let num1 = 10,
    num2 = 20,
    result;
if (result === null || result === undefined) {
  if (num1 !== null && num1 !== undefined) {
    result = num1;
  } else {
    result = num2;
  }
}
//Ответ: 
// let num1 = 10,
//     num2 = 20,
//     result;
// result ??= num1 ?? num2;

//Циклы while и for
//#1
let i = 3;
while (i) {
  alert( i-- );
}
//Ответ: 1

//#2
//#2.1
let i2 = 0;
while (++i2 < 5) alert( i2 );
//Ответ: от 1 до 4

//#2.2
let i3 = 0;
while (i3++ < 5) alert( i3 );
//Ответ: от 1 до 5

//#3
//#3.1
for (let i = 0; i < 5; i++) alert( i ); 
//Ответ: от 0 до 4

//#3.2
for (let i = 0; i < 5; ++i) alert( i );
//Ответ: от 0 до 4

//#4
for(i=2; i<10;i++)
{
    if(i%2 == 0){
        alert(i)
    }
}

//#5
let i4 =0;
while ( i < 3) {
  alert(`number ${i4}!`);
  i4++;
}

//#6
let = sum;
do{
    sum = prompt("Введите значение больше 100",0)
} while(sum<=100 && sum);

//#7
let n = 10;
nextRou:
for (let i = 2; i <= n; i++) {
  for (let j = 2; j < i; j++) {
    if (i % j == 0) continue nextRou;
  }
  alert(i);
}