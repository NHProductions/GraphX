// Example: Pascal Triangle up to row n.
function main(globalGraph, node) {
    var ID = 0;
    globalGraph = new graph([new graphNode(-50, 100, `1`)], []); globalGraph.nodes[0].id = ID++;
    var rowChosen = 10;
    
    var previousRow = [globalGraph.nodes[0]];
    function interprolateColor(color1, color2, t) {
        return `rgb(${Math.round(color1[0] + (color2[0] - color1[0] )*t ) }, ${color1[1] + (color2[1] - color1[1] )*t }, ${color1[2] + (color2[2] - color1[2] )*t} )`
    }
    function getColor(x, row) {
        var center = (row - 1) / 2;
        var distance = Math.abs(x - center);
        var t = distance / center;
        var center = [0, 100, 255];
        var outside = [255,50,50];
        return interprolateColor(center, outside, t);
    }
    for (var i = 2; i < rowChosen; i++) {
        var toPrint = [];
        
        var currentRow = [];
        // populate currentRow
        for (var j = 0; j < i; j++) {
            if (j == 0 || j == i-1) {
                let toPush = new graphNode((j-i/2)*100, i*100, `1`); toPush.id = ID++;
                currentRow.push(toPush);
                globalGraph.nodes.push(toPush);
                var toConnect = j == 0 ? previousRow[0] : previousRow[previousRow.length-1];
                toPush.color = getColor(j,i);
                globalGraph.edges.push(new edge(toConnect, toPush));
                
            }
            else {
                let add1 = previousRow[j-1];
                let add2 = previousRow[j];
                let val = Number(add1.name) + Number(add2.name);
                let toPush = new graphNode((j-i/2)*100, i*100, `${val}`); toPush.id = ID++;
                currentRow.push(toPush);
                toPush.color = getColor(j,i);
                globalGraph.nodes.push(toPush);
                globalGraph.edges.push(new edge(add1, toPush));
                globalGraph.edges.push(new edge(add2, toPush));
            }
        }
        previousRow = currentRow;

    }


    return globalGraph;
}