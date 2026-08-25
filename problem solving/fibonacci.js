function fibonacci(n) {
  let series = [0, 1]; // first two numbers are fixed

  for (let i = 2; i < n; i++) {
    series[i] = series[i - 1] + series[i - 2];
  }

  return series.slice(0, n);
}

console.log(fibonacci(8)); // [0, 1, 1, 2, 3, 5, 8, 13]