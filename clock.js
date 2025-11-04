const clockWidthPx = 600;
const clockPixelsX = 11;
const clockHeightPx = 600;
const clockPixelsY = 11;

const clockFace = document.getElementById('clockFace');

clockFace.setAttribute('value', 'Goodbye, World!');
clockFace.style.height = `${clockHeightPx}px`;
clockFace.style.width = `${clockWidthPx}px`;

// Create pixels
for (let y = 0; y < clockPixelsY; y++) {
    const row = document.createElement('div');
    row.classList.add('row');
    clockFace.appendChild(row);
    for (let x = 0; x < clockPixelsX; x++) {
        const pixel = document.createElement('div');
        pixel.classList.add('pixel');
        pixel.id = `pixel-${x}-${y}`;
        console.log(`pixel width: ${clockWidthPx / clockPixelsX}px`);
        pixel.style.width = `${clockWidthPx / clockPixelsX}px`;
        pixel.style.height = `${clockHeightPx / clockPixelsY}px`;
        row.appendChild(pixel);
    }
}

// Find centre pixel
const centerX = Math.floor(clockPixelsX / 2);
const centerY = Math.floor(clockPixelsY / 2);
const centerPixel = document.getElementById(`pixel-${centerX}-${centerY}`);
centerPixel.style.backgroundColor = 'red';