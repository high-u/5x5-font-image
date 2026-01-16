// Pixel font data - each character stores only its actual pixels (trimmed)
// Format: { pixels: 2D array, width: number }
const fontData = {
    // Row 1: A-N
    'A': {
        pixels: [
            [0,1,1,0],
            [1,0,0,1],
            [1,1,1,1],
            [1,0,0,1],
            [1,0,0,1]
        ],
        width: 4
    },
    'B': {
        pixels: [
            [1,1,0,0],
            [1,0,1,0],
            [1,1,1,1],
            [1,0,0,1],
            [1,1,1,0]
        ],
        width: 4
    },
    'C': {
        pixels: [
            [0,1,1,1],
            [1,0,0,0],
            [1,0,0,0],
            [1,0,0,0],
            [0,1,1,1]
        ],
        width: 4
    },
    'D': {
        pixels: [
            [1,1,1,0],
            [1,0,0,1],
            [1,0,0,1],
            [1,0,0,1],
            [1,1,1,0]
        ],
        width: 4
    },
    'E': {
        pixels: [
            [1,1,1],
            [1,0,0],
            [1,1,1],
            [1,0,0],
            [1,1,1]
        ],
        width: 3
    },
    'F': {
        pixels: [
            [1,1,1],
            [1,0,0],
            [1,1,1],
            [1,0,0],
            [1,0,0]
        ],
        width: 3
    },
    'G': {
        pixels: [
            [0,1,1,0],
            [1,0,0,0],
            [1,0,1,1],
            [1,0,0,1],
            [0,1,1,0]
        ],
        width: 4
    },
    'H': {
        pixels: [
            [1,0,0,1],
            [1,0,0,1],
            [1,1,1,1],
            [1,0,0,1],
            [1,0,0,1]
        ],
        width: 4
    },
    'I': {
        pixels: [
            [1,1,1],
            [0,1,0],
            [0,1,0],
            [0,1,0],
            [0,1,0]
        ],
        width: 3
    },
    'J': {
        pixels: [
            [0,0,0,1],
            [0,0,0,1],
            [0,0,0,1],
            [1,0,0,1],
            [0,1,1,0]
        ],
        width: 4
    },
    'K': {
        pixels: [
            [1,0,0,1],
            [1,0,1,0],
            [1,1,0,0],
            [1,0,1,0],
            [1,0,0,1]
        ],
        width: 4
    },
    'L': {
        pixels: [
            [1,0,0,0],
            [1,0,0,0],
            [1,0,0,0],
            [1,0,0,0],
            [1,1,1,1]
        ],
        width: 4
    },
    'M': {
        pixels: [
            [0,1,0,1,0],
            [0,1,0,1,0],
            [1,0,1,0,1],
            [1,0,1,0,1],
            [1,0,0,0,1]
        ],
        width: 5
    },
    'N': {
        pixels: [
            [1,0,0,1],
            [1,1,0,1],
            [1,1,1,1],
            [1,0,1,1],
            [1,0,0,1]
        ],
        width: 4
    },
    // Row 2: O-Z
    'O': {
        pixels: [
            [0,1,1,0],
            [1,0,0,1],
            [1,0,0,1],
            [1,0,0,1],
            [0,1,1,0]
        ],
        width: 4
    },
    'P': {
        pixels: [
            [1,1,1,0],
            [1,0,0,1],
            [1,1,1,0],
            [1,0,0,0],
            [1,0,0,0]
        ],
        width: 4
    },
    'Q': {
        pixels: [
            [0,1,1,1,0],
            [1,0,0,0,1],
            [1,0,0,0,1],
            [1,0,0,1,0],
            [0,1,1,0,1]
        ],
        width: 5
    },
    'R': {
        pixels: [
            [1,1,1,0],
            [1,0,0,1],
            [1,1,1,0],
            [1,0,0,1],
            [1,0,0,1]
        ],
        width: 4
    },
    'S': {
        pixels: [
            [0,1,1,1],
            [1,0,0,0],
            [0,1,1,0],
            [0,0,0,1],
            [1,1,1,0]
        ],
        width: 4
    },
    'T': {
        pixels: [
            [1,1,1,1,1],
            [0,0,1,0,0],
            [0,0,1,0,0],
            [0,0,1,0,0],
            [0,0,1,0,0]
        ],
        width: 5
    },
    'U': {
        pixels: [
            [1,0,0,1],
            [1,0,0,1],
            [1,0,0,1],
            [1,0,0,1],
            [0,1,1,0]
        ],
        width: 4
    },
    'V': {
        pixels: [
            [1,0,0,0,1],
            [1,0,0,0,1],
            [0,1,0,1,0],
            [0,1,0,1,0],
            [0,0,1,0,0]
        ],
        width: 5
    },
    'W': {
        pixels: [
            [1,0,0,0,1],
            [1,0,1,0,1],
            [1,0,1,0,1],
            [1,0,1,0,1],
            [0,1,0,1,0]
        ],
        width: 5
    },
    'X': {
        pixels: [
            [1,0,0,0,1],
            [0,1,0,1,0],
            [0,0,1,0,0],
            [0,1,0,1,0],
            [1,0,0,0,1]
        ],
        width: 5
    },
    'Y': {
        pixels: [
            [1,0,0,0,1],
            [0,1,0,1,0],
            [0,0,1,0,0],
            [0,0,1,0,0],
            [0,0,1,0,0]
        ],
        width: 5
    },
    'Z': {
        pixels: [
            [1,1,1,1],
            [0,0,0,1],
            [0,1,1,0],
            [1,0,0,0],
            [1,1,1,1]
        ],
        width: 4
    },
    // Row 3: 0-9
    '0': {
        pixels: [
            [0,1,0],
            [1,0,1],
            [1,0,1],
            [1,0,1],
            [0,1,0]
        ],
        width: 3
    },
    '1': {
        pixels: [
            [1,1],
            [0,1],
            [0,1],
            [0,1],
            [0,1]
        ],
        width: 2
    },
    '2': {
        pixels: [
            [1,1,0],
            [0,0,1],
            [0,1,0],
            [1,0,0],
            [1,1,1]
        ],
        width: 3
    },
    '3': {
        pixels: [
            [1,1,0],
            [0,0,1],
            [1,1,0],
            [0,0,1],
            [1,1,0]
        ],
        width: 3
    },
    '4': {
        pixels: [
            [1,0,1],
            [1,0,1],
            [1,1,1],
            [0,0,1],
            [0,0,1]
        ],
        width: 3
    },
    '5': {
        pixels: [
            [1,1,1],
            [1,0,0],
            [1,1,1],
            [0,0,1],
            [1,1,0]
        ],
        width: 3
    },
    '6': {
        pixels: [
            [0,1,1],
            [1,0,0],
            [1,1,1],
            [1,0,1],
            [1,1,1]
        ],
        width: 3
    },
    '7': {
        pixels: [
            [1,1,1],
            [1,0,1],
            [0,0,1],
            [0,0,1],
            [0,0,1]
        ],
        width: 3
    },
    '8': {
        pixels: [
            [1,1,1],
            [1,0,1],
            [0,1,0],
            [1,0,1],
            [1,1,1]
        ],
        width: 3
    },
    '9': {
        pixels: [
            [1,1,0],
            [1,0,1],
            [1,1,1],
            [0,0,1],
            [1,1,0]
        ],
        width: 3
    },
    // Row 4: !@#$%^&*()_-+=
    '!': {
        pixels: [
            [1],
            [1],
            [1],
            [0],
            [1]
        ],
        width: 1
    },
    '@': {
        pixels: [
            [0,1,1,1,0],
            [1,0,0,0,1],
            [1,0,1,1,1],
            [1,0,1,0,1],
            [0,1,1,1,0]
        ],
        width: 5
    },
    '#': {
        pixels: [
            [0,1,0,1,0],
            [1,1,1,1,1],
            [0,1,0,1,0],
            [1,1,1,1,1],
            [0,1,0,1,0]
        ],
        width: 5
    },
    '$': {
        pixels: [
            [0,1,1,1,0],
            [1,0,1,0,0],
            [0,1,1,1,0],
            [0,0,1,0,1],
            [0,1,1,1,0]
        ],
        width: 5
    },
    '%': {
        pixels: [
            [1,0,0,1],
            [0,0,1,1],
            [0,1,1,0],
            [1,1,0,0],
            [1,0,0,1]
        ],
        width: 4
    },
    '^': {
        pixels: [
            [0,1,0],
            [1,0,1],
            [0,0,0],
            [0,0,0],
            [0,0,0]
        ],
        width: 3
    },
    '&': {
        pixels: [
            [0,1,0,0],
            [1,0,1,0],
            [0,1,0,0],
            [1,0,1,1],
            [1,1,1,0]
        ],
        width: 4
    },
    '*': {
        pixels: [
            [1,0,0,0,1],
            [0,1,0,1,0],
            [1,1,1,1,1],
            [0,1,0,1,0],
            [1,0,0,0,1]
        ],
        width: 5
    },
    '(': {
        pixels: [
            [0,1],
            [1,0],
            [1,0],
            [1,0],
            [0,1]
        ],
        width: 2
    },
    ')': {
        pixels: [
            [1,0],
            [0,1],
            [0,1],
            [0,1],
            [1,0]
        ],
        width: 2
    },
    '_': {
        pixels: [
            [0,0,0],
            [0,0,0],
            [0,0,0],
            [0,0,0],
            [1,1,1]
        ],
        width: 3
    },
    '-': {
        pixels: [
            [0,0,0],
            [0,0,0],
            [1,1,1],
            [0,0,0],
            [0,0,0]
        ],
        width: 3
    },
    '+': {
        pixels: [
            [0,0,0],
            [0,1,0],
            [1,1,1],
            [0,1,0],
            [0,0,0]
        ],
        width: 3
    },
    '=': {
        pixels: [
            [0,0,0],
            [1,1,1],
            [0,0,0],
            [1,1,1],
            [0,0,0]
        ],
        width: 3
    },
    // Row 5: {}[]|\:;"'<,>.?/`
    '{': {
        pixels: [
            [0,1,1],
            [0,1,0],
            [1,1,0],
            [0,1,0],
            [0,1,1]
        ],
        width: 3
    },
    '}': {
        pixels: [
            [1,1,0],
            [0,1,0],
            [0,1,1],
            [0,1,0],
            [1,1,0]
        ],
        width: 3
    },
    '[': {
        pixels: [
            [1,1],
            [1,0],
            [1,0],
            [1,0],
            [1,1]
        ],
        width: 2
    },
    ']': {
        pixels: [
            [1,1],
            [0,1],
            [0,1],
            [0,1],
            [1,1]
        ],
        width: 2
    },
    '|': {
        pixels: [
            [1],
            [1],
            [1],
            [1],
            [1]
        ],
        width: 1
    },
    '\\': {
        pixels: [
            [1,0,0],
            [1,0,0],
            [0,1,0],
            [0,0,1],
            [0,0,1]
        ],
        width: 3
    },
    ':': {
        pixels: [
            [0],
            [1],
            [0],
            [1],
            [0]
        ],
        width: 1
    },
    ';': {
        pixels: [
            [0,0],
            [0,1],
            [0,0],
            [0,1],
            [1,0]
        ],
        width: 2
    },
    '"': {
        pixels: [
            [1,1],
            [1,1],
            [0,0],
            [0,0],
            [0,0]
        ],
        width: 2
    },
    "'": {
        pixels: [
            [1],
            [1],
            [0],
            [0],
            [0]
        ],
        width: 1
    },
    '<': {
        pixels: [
            [0,0,1],
            [0,1,0],
            [1,0,0],
            [0,1,0],
            [0,0,1]
        ],
        width: 3
    },
    ',': {
        pixels: [
            [0,0],
            [0,0],
            [0,0],
            [0,1],
            [1,0]
        ],
        width: 2
    },
    '>': {
        pixels: [
            [1,0,0],
            [0,1,0],
            [0,0,1],
            [0,1,0],
            [1,0,0]
        ],
        width: 3
    },
    '.': {
        pixels: [
            [0],
            [0],
            [0],
            [0],
            [1]
        ],
        width: 1
    },
    '?': {
        pixels: [
            [1,1,1],
            [0,0,1],
            [0,1,0],
            [0,0,0],
            [0,1,0]
        ],
        width: 3
    },
    '/': {
        pixels: [
            [0,0,1],
            [0,0,1],
            [0,1,0],
            [1,0,0],
            [1,0,0]
        ],
        width: 3
    },
    '`': {
        pixels: [
            [1,0],
            [0,1],
            [0,0],
            [0,0],
            [0,0]
        ],
        width: 2
    }
};

const CHAR_HEIGHT = 5;
const SPACE_WIDTH = 2;
const CHAR_SPACING = 1;
const LINE_SPACING = 1;
const CANVAS_SIZE = 896;
const MARGIN = 1;

function drawCharacter(ctx, char, x, y) {
    const upperChar = char.toUpperCase();
    
    if (char === ' ') {
        // Space: 2x5, no drawing
        return SPACE_WIDTH;
    }
    
    const charData = fontData[upperChar];
    
    if (!charData) {
        // Unknown character: draw 2x5 black block
        ctx.fillStyle = '#000000';
        ctx.fillRect(x, y, SPACE_WIDTH, CHAR_HEIGHT);
        return SPACE_WIDTH;
    }
    
    // Draw the character pixel by pixel
    ctx.fillStyle = '#000000';
    for (let row = 0; row < CHAR_HEIGHT; row++) {
        for (let col = 0; col < charData.width; col++) {
            if (charData.pixels[row] && charData.pixels[row][col] === 1) {
                ctx.fillRect(x + col, y + row, 1, 1);
            }
        }
    }
    
    return charData.width;
}

function render() {
    const canvas = document.getElementById('canvas');
    const ctx = canvas.getContext('2d');
    const text = document.getElementById('inputText').value;
    
    // Fill white background
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    
    const lines = text.split('\n');
    let currentY = MARGIN;
    
    for (const line of lines) {
        if (currentY >= CANVAS_SIZE) break;
        
        let currentX = MARGIN;
        
        for (const char of line) {
            if (currentX >= CANVAS_SIZE) break;
            
            const charWidth = drawCharacter(ctx, char, currentX, currentY);
            currentX += charWidth + CHAR_SPACING;
        }
        
        currentY += CHAR_HEIGHT + LINE_SPACING;
    }
}

function downloadPNG() {
    const canvas = document.getElementById('canvas');
    const link = document.createElement('a');
    link.download = 'pixel-text.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
}

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('renderBtn').addEventListener('click', render);
    
    // Initial render with empty canvas (white)
    const canvas = document.getElementById('canvas');
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
});
