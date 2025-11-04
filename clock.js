const clockWidthPx = 400;
const clockHeightPx = 400;

const xMin = -50;
const xMax = 50;
const yMin = -50;
const yMax = 50;

const clockFace = document.getElementById('clockFace');

clockFace.style.height = `${clockHeightPx}px`;
clockFace.style.width = `${clockWidthPx}px`;

// Create pixels
for (let y = yMin; y < yMax; y++) {
    const row = document.createElement('div');
    row.classList.add('row');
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