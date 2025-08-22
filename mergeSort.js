function mergeSort(arr) {
    if (arr.length <= 1) return arr;

    const mid = Math.floor(arr.length / 2);
    const left = mergeSort(arr.slice(0, mid));
    const right = mergeSort(arr.slice(mid));

    return merge(left, right)
}

function merge (a, b) {
    const result = []
    let x = 0;
    let y = 0;
    while (x < a.length && y < b.length) {
        if (a[x] < b[y]) {
            result.push(a[x])
            x++;
        } else {
            result.push(b[y])
            y++;
        }
    }
    return result.concat(a.slice(x), b.slice(y));
}

console.log(mergeSort([3, 2, 1, 13, 8, 5, 0, 1]))
console.log(mergeSort([105, 79, 100, 110]))