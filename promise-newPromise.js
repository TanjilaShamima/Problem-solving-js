// A-Z about Promise
// new Promise
// Promise.resolve
// Promise.reject
// Promise.all
// Promise.any
// Promise.race
// Promise.allSettled
// Promise.prototype.then
// Promise.prototype.catch
// Promise.prototype.finally

const myPromise = new Promise((resolve, reject) => {
  const success = true; // Simulate success or failure
  if (success) {
    resolve("Operation was successful!");
  } else {
    reject("Operation failed.");
  }
});
myPromise
  .then((result) => {
    console.log(result); // "Operation was successful!"
  })
  .catch((error) => {
    console.error(error); // "Operation failed."
  })
  .finally(() => {
    console.log("Promise has settled."); // Always runs
  });

// API cal using promise
const fetchData = () => {
  return new Promise((resolve, reject) => {
    fetch("https://jsonplaceholder.typicode.com/posts/1")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        return response.json();
      })
      .then((data) => resolve(data))
      .catch((error) => reject(error));
  });
};

fetchData()
  .then((data) => {
    console.log(data); // Logs the fetched data
  })
  .catch((error) => {
    console.error("Error fetching data:", error); // Logs any error that occurred during the fetch
  })
  .finally(() => {
    console.log("Fetch operation completed."); // Always runs
  });
