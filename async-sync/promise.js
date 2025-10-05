const fetchData = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Data fetched successfully!");
  }, 1000);
});

fetchData.then((res) => console.log(res));


const fetchDataByAsyncAwait = async () => {
  const response = await fetch("https://api.example.com/data");
  const data = await response.json();
  return data;
};

fetchDataByAsyncAwait().then((data) => console.log(data));
