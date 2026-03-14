let n = 5;

for (let i = 0; i < n; i++) {
    let line = "";

    for (let s = 0; s < i; s++) {
        line += " ";
    }

    let num = 1;
    let row = n - i - 1;

    for (let j = 0; j <= row; j++) {
        line += num + " ";
        num = num * (row - j) / (j + 1);
    }

    console.log(line.trim());
}
