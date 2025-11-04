const clockWidthPx = 700;
const clockHeightPx = 700;

const xMin = -50;
const xMax = 50;
const yMin = -50;
const yMax = 50;

const clockFace = document.getElementById('clockFace');

clockFace.style.display = 'flex';
clockFace.style.flexDirection = 'column';

clockFace.style.height = `${clockHeightPx}px`;
clockFace.style.width = `${clockWidthPx}px`;

// Create pixels
for (let y = yMin; y < yMax; y++) {
    const row = document.createElement('div');
    row.classList.add('row');
    row.style.display = 'flex';
    row.style.flexDirection = 'row';
    clockFace.appendChild(row);
    for (let x = xMin; x < xMax; x++) {
        const pixel = document.createElement('div');
        pixel.classList.add('pixel');
        pixel.id = `pixel-${x}-${y}`;
        const pixelwidth = clockWidthPx / (Math.abs(xMin) + Math.abs(xMax));
        const pixelheight = clockHeightPx / (Math.abs(yMin) + Math.abs(yMax));
        console.log(`pixel width: ${Math.floor(clockWidthPx / (Math.abs(xMin)) + Math.abs(xMax) + 1)}px`);
        pixel.style.width = `${pixelwidth}px`;
        pixel.style.height = `${pixelheight}px`;
        row.appendChild(pixel);
    }
}

const centerPixel = document.getElementById(`pixel-${0}-${0}`);
centerPixel.style.backgroundColor = 'red';

const drawPixel = (x, y, colour) => {
    if (!colour) {
        colour = 'black';
    }
    console.log(`pixel-${Math.round(x)}-${Math.round(y)}`)
    const pixel = document.getElementById(`pixel-${Math.round(x)}-${Math.round(y)}`);
    if (pixel) {
        console.log(`Drawing pixel at ${x}, ${y} with colour ${colour}`);
        pixel.style.backgroundColor = colour;
    }
}

const drawLine = (a, b, colour) => {
    function g(t) {
        return {
            x: a.x + (b.x - a.x) * t,
            y: a.y + (b.y - a.y) * t
        };
    }
    for (let t = 0; t <= 1; t += 0.01) {
        console.log(g(t))
        drawPixel(Math.round(g(t).x), Math.round(g(t).y), colour);
    }
}

const drawCircle = (center, radius, colour) => {
    console.log('Drawing circle');
    for (let angle = 0; angle <= 2 * Math.PI; angle += 0.01) {
        const x = center.x + radius * Math.cos(angle);
        const y = center.y + radius * Math.sin(angle);
        drawPixel(Math.round(x), Math.round(y), colour);
    }
}

const getHours = () => {
    const now = new Date();
    return now.getHours() % 12;
}

const getHoursCoords = (hours) => {
    const angle = (hours / 12) * 2 * Math.PI - Math.PI / 2;
    const radius = 20;
    return {
        x: radius * Math.cos(angle),
        y: radius * Math.sin(angle)
    }
}

const getMins = () => {
    const now = new Date();
    return now.getMinutes();
}

const getMinsCoords = (mins) => {
    const angle = (mins / 60) * 2 * Math.PI - Math.PI / 2;
    const radius = 30;
    return {
        x: radius * Math.cos(angle),
        y: radius * Math.sin(angle)
    }
}

const drawClock = () => {
    drawCircle({ x: 0, y: 0 }, 40, 'lightgrey');
    const hours = getHours();
    const hoursCoords = getHoursCoords(hours);
    drawLine({ x: 0, y: 0 }, hoursCoords, 'black');

    const mins = getMins();
    const minsCoords = getMinsCoords(mins);
    drawLine({ x: 0, y: 0 }, minsCoords, 'black');
}

drawClock();