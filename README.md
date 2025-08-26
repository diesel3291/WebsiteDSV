# KODAK Digital Single Vision Lenses - Interactive Comparison Website

An interactive web application that demonstrates the optical quality difference between Standard Lenses and KODAK Digital Single Vision Lenses across various prescription strengths.

## Features

### Desktop View
- **Side-by-side comparison**: Split-screen view showing Standard Lenses (left) vs KODAK Digital Single Vision Lenses (right)
- **Real-time comparison**: Instantly see the difference in optical quality between lens types

### Mobile View
- **Interactive slider**: Draggable comparison slider allowing users to reveal/hide each lens type
- **Touch-enabled**: Full touch support for mobile devices
- **Smooth transitions**: Seamless sliding between Standard and KODAK lens views

### Interactive Controls

#### Grid Toggle
- **ON/OFF switch**: Toggle grid overlay to visualize lens distortion
- **Distortion visualization**: 
  - Standard lenses show pink/purple grid distortion at high prescriptions (≥±4.00)
  - KODAK lenses maintain clear, undistorted grid pattern

#### Prescription Selector
- **Range**: -8.00 to +8.00 diopters
- **Dropdown menu**: Click to select different prescription strengths
- **Dynamic updates**: Images update instantly based on selected prescription

### Keyboard Shortcuts
- `G` - Toggle grid overlay on/off
- `Arrow Up/Down` - Navigate through prescription values
- `Arrow Left/Right` - Navigate mobile slider (mobile view only)

## Technical Details

### Technologies Used
- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with flexbox, animations, and responsive design
- **JavaScript (ES6)**: Interactive functionality and state management
- **Responsive Design**: Automatic switching between desktop and mobile layouts at 768px breakpoint

### File Structure
```
├── index.html          # Main HTML file
├── app.js             # Combined JavaScript (image data + functionality)
├── styles.css         # All styling
├── server.js          # Node.js server (optional)
├── test-mobile.html   # Mobile view testing
└── images/            # All lens and grid images
    ├── Office 640x960 [Standard/KODAK] [prescription].jpg
    └── Grid 640x960 [Standard/KODAK] [prescription].png
```

### Browser Compatibility
- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## Installation & Usage

### Local Development
1. Clone the repository:
   ```bash
   git clone https://github.com/diesel3291/WebsiteDSV.git
   cd WebsiteDSV
   ```

2. Open directly in browser:
   ```bash
   # Windows
   start index.html
   
   # Mac
   open index.html
   
   # Linux
   xdg-open index.html
   ```

3. Or use the Node.js server (optional):
   ```bash
   node server.js
   # Then open http://localhost:3000 in your browser
   ```

### Testing Mobile View
- Open `test-mobile.html` to force mobile view on desktop
- Or resize your browser window below 768px width
- Use browser developer tools device emulation

## Key Demonstrations

### Prescription Impact
The website effectively demonstrates how prescription strength affects lens performance:
- **Low prescriptions (±2.00)**: Minimal difference between lens types
- **Medium prescriptions (±4.00)**: Noticeable distortion begins in standard lenses
- **High prescriptions (±6.00 to ±8.00)**: Significant distortion in standard lenses while KODAK lenses maintain clarity

### KODAK Lens Advantages
- **Superior optical clarity**: Minimal distortion even at high prescriptions
- **Better peripheral vision**: Reduced edge distortion
- **Consistent image quality**: Maintains clarity across the entire lens surface

## Development Notes

### Image Naming Convention
- Background images: `[Scene] 640x960 [LensType] [Prescription].jpg`
- Grid overlays: `Grid 640x960 [LensType] [Prescription].png`
- Prescriptions: `-800`, `-600`, `-400`, `-200`, `000`, `+200`, `+400`, `+600`, `+800`

### Responsive Breakpoint
- Desktop: > 768px width
- Mobile: ≤ 768px width

## License
© KODAK Lenses - All rights reserved

## Contact
For questions or support regarding this demonstration website, please contact the KODAK Lenses team.
