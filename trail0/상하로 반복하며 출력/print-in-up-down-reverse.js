const fs = require('fs');
let input = fs.readFileSync(0).toString().trim();

let array = [];
for (let i = 0; i < input; i++) {
    array.push([]);
    for (let j = 0; j < input; j++) {
        array[i].push([]);
    }
}

for (let i = 0; i < input; i++) {
    let cnt;
    if (i % 2 != 0) { // 홀수 1, 3
        cnt = input;
        for (let j = 0; j < input; j++) {
            // 01, 11, 21, 31
            // 03, 13, 23, 33
            array[j][i] = cnt;
            cnt--;
        }
    } else { // 짝수 0, 2
        cnt = 1;
        for (let j = 0; j < input; j++) {
            // 00, 10, 20, 30
            // 02, 12, 22, 32
            array[j][i] = cnt;
            cnt++;
        }
    }
}

for (let i = 0; i < input; i++) {
    let result = "";
    for (let j = 0; j < input; j++) {
        result += array[i][j];
    }
    console.log(result);
}