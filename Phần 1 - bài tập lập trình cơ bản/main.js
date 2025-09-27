// ! Bài 1:
let squareLength = 5;
const perimeter = squareLength * 4;
const area = squareLength * squareLength;
console.log(`Kết quả bài 1: \nchu vi: ${perimeter} diện tích: ${area}`);
console.log("==========");

// ! Bài 2:

const n = 5;
const nn = n * 11;
const nnn = n * 111;

console.log(
  `Kết quả bài 2: \n Phương trình có dạng n + nn + nnn là:\n ${n} + ${nn} + ${nnn} = ${
    n + nn + nnn
  }`
);
console.log("==========");

// ! Bài 3:
let arrNumber = [1, 69, 69];
console.log(
  `Kết quả bài 3: \nSố lớn nhất là trong 3 số ${arrNumber.join(
    ", "
  )} là ${Math.max(...arrNumber)}`
);
console.log("==========");

// ! Bài 4:
const start = 14;
const end = 20;

if (start > end) {
  console.log("số bắt đầu phải nhỏ hơn số kết thúc");
} else {
  const random = Math.floor(Math.random() * (start - end + 1) + end);
  console.log(
    `Kết quả bài 4: \nSố ngẫu nhiên từ ${start} đên ${end} Là: ${random}`
  );
}

console.log("==========");

// ! Bài 5:

const one = 5;
const two = 3;

const plus = one + two;
const minus = one - two;
const times = one * two;
const division = one / two;
const modulue = one % two;
console.log(`Kết quả bài 5:`);
console.log(`${one} + ${two} = ${plus}`);
console.log(`${one} - ${two} = ${minus}`);
console.log(`${one} * ${two} = ${times}`);
console.log(`${one} / ${two} = ${division}`);
console.log(`${one} % ${two} = ${modulue}`);

// ! Bài 6:

const scoreOne = 5;
const scoreTwo = 8;
const scoreThree = 5;

console.log(`Kết quả bài 6:`);
console.log(
  `Max: ${Math.max(scoreOne, scoreTwo, scoreThree)}, AVg: ${
    (scoreOne + scoreTwo + scoreThree) / 3
  }`
);
