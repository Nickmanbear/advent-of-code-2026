import { getFileContent } from '../helpers/ReadFromFile.ts';

const data = getFileContent('3.txt');

const input = data.split('\n').map(row => row.split(''));

console.log(a(input));
console.log(b(input));

function a(input: string[][]): number {
    let squareCount = 0;

    for (let y = 0; y < input.length; y++) {
        const row = input[y];
        for (let x = 0; x < row.length-1; x++) {
            const spot = row[x];
            if (spot === '.') continue;
            for (let xNext = x+1; xNext < row.length-1; xNext++) {
                if (row[xNext] === '.' || y+(xNext-x) >= row.length-1) continue;
                if (input[y+(xNext-x)][x] === '#' && input[y+(xNext-x)][xNext] === '#') squareCount++;
            }

        }
    }

    return squareCount; 
}

function b(input: string[][]): number {
    let squareCount = 0;

    for (let y = 0; y < input.length; y++) {
        const row = input[y];
        for (let x = 0; x < row.length-1; x++) {
            const spot = row[x];
            if (spot === '.') continue;
            // regular squares
            for (let xNext = x+1; xNext < row.length-1; xNext++) {
                if (row[xNext] === '.' || y+(xNext-x) >= row.length-1) continue;
                if (input[y+(xNext-x)][x] === '#' && input[y+(xNext-x)][xNext] === '#') squareCount++;
            }

            // rotated squares
            for (let yNext = y+1; yNext < input.length-1; yNext++) {
                for (let xNext = 0; xNext < x; xNext++) {
                    const ydiff = Math.abs(yNext-y);
                    const xdiff = Math.abs(xNext-x);
                    if (input[yNext]?.[xNext] === '#' && input[yNext+xdiff]?.[xNext+ydiff] === '#' && input[y+xdiff]?.[x+ydiff] === '#') squareCount++;
                }
            }
        }
    }

    return squareCount; 
}
