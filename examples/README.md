# GraphX Examples
This folder contains some pretty cool examples that were made using the GraphX API.

## Graph Type Generators
cycle.js generates a cycle graph (C<sub>n</sub>) - a graph wherein the vertices create a cycle, each having 2 neighbors - for some n. 

wheel.js generates a wheel graph (W<sub>n</sub>) - a cycle graph where there's an additional node that connects to all cycle nodes, which forms a wheel shape - for some n.

completeGraph.js generates a complete graph K<sub>n</sub> - A graph wherein all vertices are connected to all other vertices, excluding itself - for some n.

## Collatz Visualizer

For those unfamiliar, the Collatz Conjecture - also called the 3n+1 problem, deals with a sequence following these rules:

if n<sub>i</sub> is even, n<sub>i+1</sub> = n<sub>i</sub>/2.
if n<sub>i</sub> is odd, n<sub>i+1</sub> = n<sub>i</sub>*3 + 1.
The actual problem here concerns the nature of this sequence: Do all integers eventually fall into a 4-2-1-4 loop when put into the Collatz function?

While this program does not have the solution to that, collatz1 and collatz2 both deal with the visualization of the collatz conjecture. collatz1.js shows how the collatz function for one number, e.x 3->10->5->16->8->4->2->1. collatz2.js shows an array of numbers, to show how different number's collatz trees eventually convert to 4->2->1.

## Pascal Visualizer

I'm sure you know what Pascal's Triangle is, but incase you dont, it's constructed by starting with a row of 1, then the next row is constructed by taking the two above terms (0 if none is available), so it looks like:
          1
        1 2 1
       1 3 3 1
      1 4 6 4 1
     1 5 10 5 1
Pascal.js visualizes this as a directed graph, with each vertex named its value in pascal's triangle, and connected to the nodes that add to it, and connects to the nodes that it adds to. Vertices in the center of their row are blue, and get redder as it goes out, eventually being fully red at the edges.
