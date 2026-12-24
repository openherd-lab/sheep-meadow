# sheep-meadow

A web page that shows the sheep of [ascii-sheep](https://github.com/openherd-lab/ascii-sheep):
https://openherd-lab.github.io/sheep-meadow/

The address keeps the sheep you made, so you can share it as a link.

It's plain HTML and JavaScript, with nothing to build. `meadow.js` loads the library from jsDelivr at
a fixed version. To use a newer one, tag it in ascii-sheep and change the version there.

To run it: `python3 -m http.server`, then open http://localhost:8000. GitHub Pages serves `main`.
