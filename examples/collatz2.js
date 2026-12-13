
// Example: Collatz Conjecture Graph for visualizing collatz for a range of numbers.
// Green nodes represent a starting number (i.e, a number that's in toDisplay).
// Blue nodes represent the 4-2-1 loop, as that's where the collatz function terminates.
// To use it, change this array:
var scale = 100; // scale value to multiply the number's position; keep at 100 if you want it on the grid.
var toDisplay = [3,5,7,9,11,13]; // Numbers that get displayed.
function collatzForNumber(num) {
    var numcpy = num;
    var toReturn = [num];
    while (numcpy >= 2) {
        if (numcpy % 2 == 0) {
            numcpy /= 2;
            toReturn.push(numcpy);
        }
        else {
            numcpy = numcpy*3 + 1;
            toReturn.push(numcpy);
        }
    }
    return toReturn.reverse();
}
function addEdgeIfNotExists(graph, a, b) {
    if (a == null || b == null) return;

    var exists = graph.edges.some(e =>
        (e.A == a && e.B == b) ||
        (e.A == b && e.B == a)
    );

    if (!exists) {
        graph.edges.push(new edge(a, b));
    }
}
function dispNum(globalGraph, yOffset, num) {
    var collatzValue = collatzForNumber(num);
    console.log(`${num} => ${collatzValue}`);

    var previousNode = null;

    for (var i = 0; i < collatzValue.length; i++) {
        var value = collatzValue[i];

        var currentNode = globalGraph.nodes.find(
            n => n.name == value
        );

        if (!currentNode) {
            var yPos = -scale * Math.log10(value * value);

            currentNode = new graphNode(
                scale * i,
                yPos + yOffset,
                String(value)
            );
            if (value == num) currentNode.color = "rgb(0,255,0)";
            globalGraph.nodes.push(currentNode);
        }
        if (previousNode != null) {
            addEdgeIfNotExists(globalGraph, currentNode, previousNode);
        }
        if (value == num) currentNode.color = "rgb(0,255,0)";
        if ([1,2,4].includes(value)) currentNode.color = "rgb(0,0,255)";
        previousNode = currentNode;
    }
}
function main(globalGraph, node) {
    globalGraph = new graph([], []);
    toDisplay.forEach((num, idx) => {
        var yScalingForThisNum = idx*20*Math.log10(toDisplay.length); // Change to whatever scaling you want.
        dispNum(globalGraph, yScalingForThisNum, num);
    })   
    return globalGraph;


}
