console.time();

const decoder = new TextDecoder();
const response = await fetch("http://localhost:4000/");

const reader = response.body.getReader();
while (true) {
  const { done, value } = await reader.read();
  if (done) break;
  console.log(decoder.decode(value));
}

// const data = response.text();
// console.timeEnd();

// let i = 0;

// for await (const chunk of response.body) {
//   i++;
//   console.log(decoder.decode(chunk));
//   if (i === 1) {
//     console.timeEnd();
//   }
// }
