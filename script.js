/**
 * Global Application Router & Audio Controller
 * Handles page states and context-dependent background music playback.
 * @param {number} pageNumber - Target page identifier.
 */
function goToPage(pageNumber) {
    // 1. Clear current active viewport states
    const activePage = document.querySelector('.page.active');
    if (activePage) {
        activePage.classList.remove('active');
        activePage.classList.add('hidden');
    }
    
    // 2. Transition directly into target layout container
    const targetPage = document.getElementById(`page-${pageNumber}`);
    if (targetPage) {
        targetPage.classList.remove('hidden');
        targetPage.classList.add('active');
    }

    // 3. Audio State Engine Configuration
    const music = document.getElementById('bg-music');
    
    if (pageNumber === 3) {
        // Triggers looping audio playback immediately upon navigating to Page 3
        music.play().catch(error => {
            console.log("Audio playback deferred pending direct viewport interaction.");
        });
    } 
    
    if (pageNumber === 1) {
        // Pauses and flushes playback position when resetting back to Page 1
        music.pause();
        music.currentTime = 0;
    }
}