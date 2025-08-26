/**
 * KODAK Digital Single Vision Lenses - Interactive Comparison Demo
 * Handles side-by-side desktop view and mobile slider interface
 */

document.addEventListener('DOMContentLoaded', function() {
    
    // State management
    let currentState = {
        prescription: '-400',
        gridVisible: false,
        currentSlide: 'standard' // for mobile view
    };
    
    // DOM Elements
    const gridToggle = document.getElementById('grid-toggle');
    const prescriptionDisplay = document.getElementById('prescription-display');
    const prescriptionValue = prescriptionDisplay.querySelector('.prescription-value');
    const prescriptionOptions = document.querySelectorAll('.prescription-option');
    
    // Desktop elements
    const standardBg = document.getElementById('standard-bg');
    const kodakBg = document.getElementById('kodak-bg');
    const standardGrid = document.getElementById('standard-grid');
    const kodakGrid = document.getElementById('kodak-grid');
    
    // Mobile elements
    const mobileStandardBg = document.getElementById('mobile-standard-bg');
    const mobileKodakBg = document.getElementById('mobile-kodak-bg');
    const mobileStandardGrid = document.getElementById('mobile-standard-grid');
    const mobileKodakGrid = document.getElementById('mobile-kodak-grid');
    const sliderArrow = document.querySelector('.slider-arrow');
    const sliderTrack = document.querySelector('.slider-track');
    
    /**
     * Format prescription value for display
     */
    function formatPrescription(value) {
        if (value === '000') return '0.00';
        if (value.startsWith('+')) {
            return '+' + (parseInt(value) / 100).toFixed(2);
        }
        return (parseInt(value) / 100).toFixed(2);
    }
    
    /**
     * Update images based on current prescription
     */
    function updateImages() {
        const scene = 'Office'; // Default scene
        
        // Get image paths from imageData
        const standardPath = imageData.getBackgroundImage(scene, 'Standard', currentState.prescription);
        const kodakPath = imageData.getBackgroundImage(scene, 'KODAK', currentState.prescription);
        const standardGridPath = imageData.getGridImage('Standard', currentState.prescription);
        const kodakGridPath = imageData.getGridImage('KODAK', currentState.prescription);
        
        // Update desktop images
        if (standardPath) {
            standardBg.src = standardPath;
            mobileStandardBg.src = standardPath;
        }
        
        if (kodakPath) {
            kodakBg.src = kodakPath;
            mobileKodakBg.src = kodakPath;
        }
        
        // Load grid images but keep them as background for overlay effect
        if (standardGridPath && currentState.gridVisible) {
            // For actual grid images, we'd load them here
            // For now, using CSS grid overlay
            standardGrid.style.backgroundImage = `url('${standardGridPath}')`;
            mobileStandardGrid.style.backgroundImage = `url('${standardGridPath}')`;
        }
        
        if (kodakGridPath && currentState.gridVisible) {
            kodakGrid.style.backgroundImage = `url('${kodakGridPath}')`;
            mobileKodakGrid.style.backgroundImage = `url('${kodakGridPath}')`;
        }
    }
    
    /**
     * Toggle grid visibility
     */
    function toggleGrid() {
        currentState.gridVisible = !currentState.gridVisible;
        
        // Update toggle switch visual state
        if (currentState.gridVisible) {
            gridToggle.classList.add('on');
            standardGrid.classList.add('active');
            kodakGrid.classList.add('active');
            mobileStandardGrid.classList.add('active');
            mobileKodakGrid.classList.add('active');
            
            // Add distortion effect for high prescriptions
            if (Math.abs(parseInt(currentState.prescription)) >= 400) {
                standardGrid.classList.add('distorted');
                mobileStandardGrid.classList.add('distorted');
            } else {
                standardGrid.classList.remove('distorted');
                mobileStandardGrid.classList.remove('distorted');
            }
        } else {
            gridToggle.classList.remove('on');
            standardGrid.classList.remove('active');
            kodakGrid.classList.remove('active');
            mobileStandardGrid.classList.remove('active');
            mobileKodakGrid.classList.remove('active');
        }
        
        updateImages();
    }
    
    /**
     * Handle grid toggle click
     */
    gridToggle.addEventListener('click', function() {
        toggleGrid();
    });
    
    /**
     * Handle prescription dropdown toggle
     */
    prescriptionDisplay.addEventListener('click', function(e) {
        if (!e.target.classList.contains('prescription-option')) {
            this.classList.toggle('active');
        }
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', function(e) {
        if (!prescriptionDisplay.contains(e.target)) {
            prescriptionDisplay.classList.remove('active');
        }
    });
    
    /**
     * Handle prescription selection
     */
    prescriptionOptions.forEach(option => {
        option.addEventListener('click', function(e) {
            e.stopPropagation();
            
            // Update active state
            prescriptionOptions.forEach(opt => opt.classList.remove('active'));
            this.classList.add('active');
            
            // Update current prescription
            currentState.prescription = this.dataset.value;
            
            // Update display
            prescriptionValue.textContent = currentState.prescription;
            
            // Close dropdown
            prescriptionDisplay.classList.remove('active');
            
            // Update images
            updateImages();
            
            // Update grid distortion effect
            if (currentState.gridVisible) {
                if (Math.abs(parseInt(currentState.prescription)) >= 400) {
                    standardGrid.classList.add('distorted');
                    mobileStandardGrid.classList.add('distorted');
                } else {
                    standardGrid.classList.remove('distorted');
                    mobileStandardGrid.classList.remove('distorted');
                }
            }
        });
    });
    
    /**
     * Handle mobile comparison slider
     */
    const sliderHandle = document.getElementById('slider-handle');
    const kodakImage = document.querySelector('.kodak-image');
    const comparisonSlider = document.querySelector('.comparison-slider');
    
    if (sliderHandle && kodakImage && comparisonSlider) {
        let isDragging = false;
        let currentPosition = 50; // Start at 50%
        
        function updateSliderPosition(percentage) {
            // Clamp percentage between 0 and 100
            percentage = Math.max(0, Math.min(100, percentage));
            currentPosition = percentage;
            
            // Update slider handle position
            sliderHandle.style.left = percentage + '%';
            
            // Update kodak image clip-path to reveal/hide
            kodakImage.style.clipPath = `inset(0 0 0 ${percentage}%)`;
        }
        
        function startDragging(e) {
            isDragging = true;
            sliderHandle.classList.add('dragging');
            e.preventDefault();
        }
        
        function stopDragging() {
            isDragging = false;
            sliderHandle.classList.remove('dragging');
        }
        
        function handleMove(clientX) {
            if (!isDragging) return;
            
            const rect = comparisonSlider.getBoundingClientRect();
            const x = clientX - rect.left;
            const percentage = (x / rect.width) * 100;
            
            updateSliderPosition(percentage);
        }
        
        // Mouse events
        sliderHandle.addEventListener('mousedown', startDragging);
        document.addEventListener('mousemove', function(e) {
            handleMove(e.clientX);
        });
        document.addEventListener('mouseup', stopDragging);
        
        // Touch events
        sliderHandle.addEventListener('touchstart', function(e) {
            startDragging(e);
        });
        
        document.addEventListener('touchmove', function(e) {
            if (!isDragging) return;
            handleMove(e.touches[0].clientX);
        });
        
        document.addEventListener('touchend', stopDragging);
        
        // Click anywhere on the slider to jump to that position
        comparisonSlider.addEventListener('click', function(e) {
            if (e.target === sliderHandle || sliderHandle.contains(e.target)) return;
            
            const rect = comparisonSlider.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const percentage = (x / rect.width) * 100;
            
            updateSliderPosition(percentage);
        });
        
        // Initialize position
        updateSliderPosition(50);
    }
    
    /**
     * Keyboard shortcuts
     */
    document.addEventListener('keydown', function(e) {
        // Toggle grid with 'G' key
        if (e.key === 'g' || e.key === 'G') {
            toggleGrid();
        }
        
        // Navigate prescriptions with arrow keys
        if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
            e.preventDefault();
            
            const currentIndex = Array.from(prescriptionOptions).findIndex(
                opt => opt.dataset.value === currentState.prescription
            );
            
            let nextIndex;
            if (e.key === 'ArrowUp') {
                nextIndex = Math.max(0, currentIndex - 1);
            } else {
                nextIndex = Math.min(prescriptionOptions.length - 1, currentIndex + 1);
            }
            
            prescriptionOptions[nextIndex].click();
        }
        
        // Mobile slider navigation with left/right arrows
        if (window.innerWidth <= 768 && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
            e.preventDefault();
            
            if (e.key === 'ArrowLeft' && currentState.currentSlide === 'kodak') {
                sliderTrack.style.transform = 'translateX(0)';
                currentState.currentSlide = 'standard';
            } else if (e.key === 'ArrowRight' && currentState.currentSlide === 'standard') {
                sliderTrack.style.transform = 'translateX(-50%)';
                currentState.currentSlide = 'kodak';
            }
        }
    });
    
    /**
     * Preload images for smooth transitions
     */
    function preloadImages() {
        const imagesToPreload = [];
        const scene = 'Office';
        
        // Collect all prescription images
        ['-800', '-600', '-400', '-200', '000', '+200', '+400', '+600', '+800'].forEach(prescription => {
            const standardPath = imageData.getBackgroundImage(scene, 'Standard', prescription);
            const kodakPath = imageData.getBackgroundImage(scene, 'KODAK', prescription);
            const standardGridPath = imageData.getGridImage('Standard', prescription);
            const kodakGridPath = imageData.getGridImage('KODAK', prescription);
            
            if (standardPath) imagesToPreload.push(standardPath);
            if (kodakPath) imagesToPreload.push(kodakPath);
            if (standardGridPath) imagesToPreload.push(standardGridPath);
            if (kodakGridPath) imagesToPreload.push(kodakGridPath);
        });
        
        // Preload all images
        imagesToPreload.forEach(src => {
            const img = new Image();
            img.src = src;
        });
        
        console.log(`Preloading ${imagesToPreload.length} images for smooth transitions...`);
    }
    
    /**
     * Handle window resize
     */
    let resizeTimeout;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(function() {
            // Reset mobile slider position on resize
            if (window.innerWidth > 768) {
                sliderTrack.style.transform = 'translateX(0)';
                currentState.currentSlide = 'standard';
            }
        }, 250);
    });
    
    /**
     * Initialize the application
     */
    function init() {
        console.log('Initializing KODAK Lenses Comparison Demo...');
        
        // Load initial images
        updateImages();
        
        // Preload all images
        preloadImages();
        
        // Set initial grid state (off by default as shown in images)
        if (currentState.gridVisible) {
            toggleGrid();
        }
        
        console.log('Initialization complete!');
        console.log('Keyboard shortcuts:');
        console.log('  G = Toggle grid overlay');
        console.log('  Arrow Up/Down = Change prescription');
        console.log('  Arrow Left/Right = Navigate mobile slider (mobile only)');
    }
    
    // Initialize the application
    init();
});
