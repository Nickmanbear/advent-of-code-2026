import { getFileContent } from '../helpers/ReadFromFile.ts';

const data: string = getFileContent('1.txt');

const input: number[] = data.split('\n').map(row => Number.parseInt(row));

console.log(a(input));
console.log(b(input));

function a(input: number[]) {
    let countMap: Map<number, number> = new Map;
    input.forEach(row => {
        countMap.set(row, (countMap.get(row) ?? 0) +1);
    });
    countMap = new Map([...countMap.entries()].sort((a, b) => b[1] - a[1]));
    const arrMap = [...countMap];
    
    return arrMap[0][0] * arrMap[1][0] * arrMap[2][0];

}

function b(input: number[]) {
    let countMap: Map<number, number> = new Map;
    input.forEach(row => {
        countMap.set(row, (countMap.get(row) ?? 0) +1);
    });
    countMap = new Map([...countMap.entries()].sort((a, b) => a[1] - b[1]));
    const arrMap = [...countMap];
    
    return arrMap[0][0] * arrMap[1][0] * arrMap[2][0];

}