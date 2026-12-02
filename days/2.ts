import { getFileContent } from '../helpers/ReadFromFile.ts';

const order = 'roygbv';
const data = getFileContent('2.txt');

const input = data.split('');

console.log(a(input));
console.log(b(input));

function a(input: string[]) {
    return walkInput(input);
}

function b(input: string[]) {
    const sortedInput = input.toSorted((a, b) => (order.indexOf(b) || 6) - (order.indexOf(a) || 6));

    return walkInput(sortedInput)
}

function walkInput(input: string[]) {
    let distance = 0;
    let curWaypoit = 'r';
    input.forEach((waypoint) => {
        let curOrder = order.slice(order.indexOf(curWaypoit)) + order.slice(0, order.indexOf(curWaypoit));
        distance += curOrder.indexOf(waypoint) || 6;
        curWaypoit = waypoint;
    });

    return distance;
}
