/**
 * Determines whether black or white text is more readable on a given hex background color.
 * The calculation uses the WCAG 2.0 formula for relative luminance to ensure accessibility and perceptual accuracy.
 *
 * @param {string} hexColor - The background hex color code (e.g., "#003366", "003366", "#036", "036").
 * @returns {string} - The contrasting text color ("#000000" for black or "#FFFFFF" for white).
 */
export function getContrastColor(hexColor) {
    // 1. Sanitize and parse the hex input into R, G, B components (0-255)
    const sanitizedHex = hexColor.startsWith('#') ? hexColor.slice(1) : hexColor;
    
    let r, g, b;

    if (sanitizedHex.length === 3) {
        // Handle shorthand #rgb
        [r, g, b] = sanitizedHex.split('').map(char => parseInt(char + char, 16));
    } else if (sanitizedHex.length === 6) {
        // Handle full #rrggbb
        r = parseInt(sanitizedHex.substring(0, 2), 16);
        g = parseInt(sanitizedHex.substring(2, 4), 16);
        b = parseInt(sanitizedHex.substring(4, 6), 16);
    } else {
        console.error("Invalid hex color code provided.");
        return "#000000"; // Default to black for safety
    }

    // 2. Calculate the relative luminance using the WCAG formula
    // This part converts each RGB component to its linear light value
    const getLinearLight = (c) => {
        c /= 255.0;
        return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    };

    const linearR = getLinearLight(r);
    const linearG = getLinearLight(g);
    const linearB = getLinearLight(b);

    const luminance = 0.2126 * linearR + 0.7152 * linearG + 0.0722 * linearB;

    // 3. Determine the best contrast color based on a luminance threshold
    // If the luminance is above the threshold (color is light), use black text.
    // If below (color is dark), use white text. A common threshold is 0.179.
    if (luminance > 0.179) {
        return "#000000"; // Black text for light backgrounds
    } else {
        return "#FFFFFF"; // White text for dark backgrounds
    }
}