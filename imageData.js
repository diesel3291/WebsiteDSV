/**
 * Image Data Organization
 * This file contains the structured data for all available images,
 * organized by scene, lens type, and prescription values.
 */

const imageData = {
    // Available scenes
    scenes: ['Office'], // More scenes can be added here in the future
    
    // Available lens types
    lensTypes: ['Standard', 'KODAK'],
    
    // Available prescription values (in diopters)
    prescriptions: [
        { value: '-800', label: '-8.00' },
        { value: '-600', label: '-6.00' },
        { value: '-400', label: '-4.00' },
        { value: '-200', label: '-2.00' },
        { value: '000', label: '0.00' },
        { value: '+200', label: '+2.00' },
        { value: '+400', label: '+4.00' },
        { value: '+600', label: '+6.00' },
        { value: '+800', label: '+8.00' }
    ],
    
    // Image file structure
    images: {
        // Background layers (Office scene)
        Office: {
            Standard: {
                '-800': 'images/Office 640x960 Standard -800.jpg',
                '-600': 'images/Office 640x960 Standard -600.jpg',
                '-400': 'images/Office 640x960 Standard -400.jpg',
                '-200': 'images/Office 640x960 Standard -200.jpg',
                '000': 'images/Office 640x960 Standard 000.jpg',
                '+200': 'images/Office 640x960 Standard +200.jpg',
                '+400': 'images/Office 640x960 Standard +400.jpg',
                '+600': 'images/Office 640x960 Standard +600.jpg',
                '+800': 'images/Office 640x960 Standard +800.jpg'
            },
            KODAK: {
                '-800': 'images/Office 640x960 KODAK -800.jpg',
                '-600': 'images/Office 640x960 KODAK -600.jpg',
                '-400': 'images/Office 640x960 KODAK -400.jpg',
                '-200': 'images/Office 640x960 KODAK -200.jpg',
                '000': 'images/Office 640x960 KODAK 000.jpg',
                '+200': 'images/Office 640x960 KODAK +200.jpg',
                '+400': 'images/Office 640x960 KODAK +400.jpg',
                '+600': 'images/Office 640x960 KODAK +600.jpg',
                '+800': 'images/Office 640x960 KODAK +800.jpg'
            }
        },
        
        // Overlay layers (Grid)
        Grid: {
            Standard: {
                '-800': 'images/Grid 640x960 Standard -800.png',
                '-600': 'images/Grid 640x960 Standard -600.png',
                '-400': 'images/Grid 640x960 Standard -400.png',
                '-200': 'images/Grid 640x960 Standard -200.png',
                '000': 'images/Grid 640x960 Standard 000.png',
                '+200': 'images/Grid 640x960 Standard +200.png',
                '+400': 'images/Grid 640x960 Standard +400.png',
                '+600': 'images/Grid 640x960 Standard +600.png',
                '+800': 'images/Grid 640x960 Standard +800.png'
            },
            KODAK: {
                '-200': 'images/Grid 640x960 KODAK -200.png',
                '+000': 'images/Grid 640x960 KODAK +000.png', // Note: Special naming with +000
                '+200': 'images/Grid 640x960 KODAK +200.png',
                '+400': 'images/Grid 640x960 KODAK +400.png',
                '+600': 'images/Grid 640x960 KODAK +600.png',
                '+800': 'images/Grid 640x960 KODAK +800.png'
            }
        }
    },
    
    /**
     * Helper function to get the background image path
     * @param {string} scene - The scene name (e.g., 'Office')
     * @param {string} lensType - The lens type ('Standard' or 'KODAK')
     * @param {string} prescription - The prescription value (e.g., '+200', '-400', '000')
     * @returns {string|null} The image path or null if not found
     */
    getBackgroundImage: function(scene, lensType, prescription) {
        try {
            return this.images[scene][lensType][prescription] || null;
        } catch (e) {
            console.warn(`Background image not found for: ${scene} ${lensType} ${prescription}`);
            return null;
        }
    },
    
    /**
     * Helper function to get the grid overlay image path
     * @param {string} lensType - The lens type ('Standard' or 'KODAK')
     * @param {string} prescription - The prescription value (e.g., '+200', '-400', '000')
     * @returns {string|null} The image path or null if not found
     */
    getGridImage: function(lensType, prescription) {
        try {
            // Handle special case for KODAK 000 which is named +000
            if (lensType === 'KODAK' && prescription === '000') {
                return this.images.Grid[lensType]['+000'] || null;
            }
            return this.images.Grid[lensType][prescription] || null;
        } catch (e) {
            console.warn(`Grid image not found for: ${lensType} ${prescription}`);
            return null;
        }
    },
    
    /**
     * Check if a specific combination exists
     * @param {string} scene - The scene name
     * @param {string} lensType - The lens type
     * @param {string} prescription - The prescription value
     * @returns {object} Object with availability for background and grid
     */
    checkAvailability: function(scene, lensType, prescription) {
        return {
            background: this.getBackgroundImage(scene, lensType, prescription) !== null,
            grid: this.getGridImage(lensType, prescription) !== null
        };
    },
    
    /**
     * Get all available prescriptions for a specific scene and lens type
     * @param {string} scene - The scene name
     * @param {string} lensType - The lens type
     * @returns {array} Array of available prescription values
     */
    getAvailablePrescriptions: function(scene, lensType) {
        const available = [];
        this.prescriptions.forEach(p => {
            const availability = this.checkAvailability(scene, lensType, p.value);
            if (availability.background || availability.grid) {
                available.push({
                    ...p,
                    hasBackground: availability.background,
                    hasGrid: availability.grid
                });
            }
        });
        return available;
    }
};

// Make imageData available globally
window.imageData = imageData;
