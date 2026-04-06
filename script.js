//your JS code here. If required.

  const tbody = document.getElementById("output");

  // Helper to create a promise with random delay (1–3 sec)
  function createPromise() {
    const time = Math.random() * 2 + 1; // between 1 and 3 seconds

    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(time);
      }, time * 1000);
    });
  }

  // Create 3 promises
  const p1 = createPromise();
  const p2 = createPromise();
  const p3 = createPromise();

  const startTime = performance.now();

  Promise.all([p1, p2, p3]).then((results) => {
    const endTime = performance.now();
    const totalTime = (endTime - startTime) / 1000;

    // Clear "Loading..." row
    tbody.innerHTML = "";

    // Add rows for each promise
    results.forEach((time, index) => {
      const row = document.createElement("tr");

      const col1 = document.createElement("td");
      col1.textContent = `Promise ${index + 1}`;

      const col2 = document.createElement("td");
      col2.textContent = time.toFixed(3);

      row.appendChild(col1);
      row.appendChild(col2);

      tbody.appendChild(row);
    });

    // Add Total row
    const totalRow = document.createElement("tr");

    const totalCol1 = document.createElement("td");
    totalCol1.textContent = "Total";

    const totalCol2 = document.createElement("td");
    totalCol2.textContent = totalTime.toFixed(3);

    totalRow.appendChild(totalCol1);
    totalRow.appendChild(totalCol2);

    tbody.appendChild(totalRow);
  });
