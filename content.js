// 1. Create the tooltip element and inject it into the page
const tooltip = document.createElement('div');
tooltip.id = 'htascan-tooltip';
document.body.appendChild(tooltip);

// 2. Listen for when the user releases the mouse button
document.addEventListener('mouseup', (event) => {
    const selectedText = window.getSelection().toString().trim();

    if (selectedText.length > 0) {
        // Calculate characters and words
        const charCount = selectedText.length;
        // Split by spaces/newlines and filter out empty strings to get an accurate word count
        const wordCount = selectedText.split(/\s+/).filter(word => word.length > 0).length;
        const readTimeSec = Math.ceil((wordCount / 200) * 60); // Assuming 200 WPM

        // Update tooltip text
        tooltip.innerHTML = `<strong>${wordCount}</strong> words | <strong>${charCount}</strong> chars | ~${readTimeSec}s read`;

        // Position the tooltip slightly above the cursor
        tooltip.style.left = `${event.pageX + 10}px`;
        tooltip.style.top = `${event.pageY - 35}px`;
        
        // Show tooltip
        tooltip.classList.add('show');
    } else {
        // Hide tooltip if nothing is selected
        tooltip.classList.remove('show');
    }
});

// Hide tooltip when the user starts clicking elsewhere
document.addEventListener('mousedown', () => {
    tooltip.classList.remove('show');
});