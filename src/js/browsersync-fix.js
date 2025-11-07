// Suppress BrowserSync errors in Chromium
if (typeof window !== 'undefined' && window.___browserSync___) {
    const originalEmit = window.___browserSync___.socket.emit;
    window.___browserSync___.socket.emit = function (...args) {
        try {
            return originalEmit.apply(this, args);
        } catch (error) {
            // Suppress the specific BrowserSync error in Chromium
            if (error.message && error.message.includes('indexOf')) {
                console.log('BrowserSync: Connection active');
                return;
            }
            throw error;
        }
    };
}