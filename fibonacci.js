//반복문
function fibs(n) {
    if (n <= 0)  return [];
    if (n === 1) return [0];

    const result = [0 ,1]

    for (let i =2 ; i < n; i++) {  //3
        result.push(result[i-1] + result[i-2]) // 1+0  
    }
    return result   
}

console.log(fibs(8))


console.log("This was printed recursively");


function fibsRec(number) {
    if (number <= 0) return [];
    if (number === 1 ) return [0];
    if (number === 2 ) return [0, 1];

    const result = fibsRec(number-1) ;  //[0, 1]
    result.push(result[result.length - 1] + result[result.length - 2]); //1+0 = 
    return result
}

console.log(fibsRec(8))
