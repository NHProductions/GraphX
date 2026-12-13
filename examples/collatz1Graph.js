

// Example: Collatz Conjecture Graph for starting n < another number.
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
function main(globalGraph, node) {
    globalGraph = new graph([], []);
    var scale = 100; // scale value to multiply the number.
    var num = 160;
    if (num <= 0) return globalGraph;
    var collatzValue = collatzForNumber(num);
    console.log(collatzValue.length);
    for (var i = 0; i < collatzValue.length; i++) {
        var yPos = -scale*Math.log10(collatzValue[i]*collatzValue[i])
        globalGraph.nodes.push(new graphNode(scale*i, yPos, String(collatzValue[i]) ) );
        if (globalGraph.nodes.length == 1) continue;
        globalGraph.edges.push(new edge(globalGraph.nodes[globalGraph.nodes.length-1], globalGraph.nodes[globalGraph.nodes.length-2]));
        console.log(`${collatzValue[i]}, ${i} ${scale*collatzValue[i]}`);
    }
    return globalGraph;


}