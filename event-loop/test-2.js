async function run() {
  console.log('A');
  await null;              // await কোনো resolved promise-এর মতই microtask বানায়
  console.log('B');        // microtask হিসাবে চলবে
  console.log('E');        // microtask হিসাবে চলবে
  console.log('F');        // microtask হিসাবে চলবে
}
run();
console.log('C');