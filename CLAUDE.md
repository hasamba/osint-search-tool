# CLAUDE.md - OSINT Search Tool v2.0

This file provides guidance to Claude Code when working with the OSINT Search Tool codebase.

## Project Overview

A comprehensive web-based OSINT (Open Source Intelligence) search tool with 450+ integrated tools across 16 specialized categories for advanced digital investigations. Built with Flask backend and vanilla JavaScript frontend.

## Build and Development Commands

### Setup
```bash
# Install dependencies
pip install -r requirements.txt

# Run development server
python app.py

# Access application
# http://localhost:5000
```

### Testing
```bash
# Manual testing - verify all sections load correctly
# Test custom engine management functionality
# Verify staggered search execution works without popup blocking
```

## Architecture Overview

### High-Level Structure
- **Flask Backend**: Minimal API server serving static files and templates
- **Single Page Application**: Tab-based navigation with 16 OSINT categories
- **Client-Side State Management**: LocalStorage for custom search engines
- **Frontend-Only Search**: Opens external tools in new tabs (no API dependencies)

### Key Components
- `app.py` - Flask application with minimal routes
- `templates/index.html` - Main SPA template with all 16 sections
- `static/js/script.js` - JavaScript for tab management, search functions, custom engines
- `static/css/style.css` - Complete styling with gradient themes and responsive design
- `__init__.py` - Package documentation and metadata

### Design Patterns
- **Tab-Based Navigation**: Single HTML file with JavaScript tab switching
- **Master Search Pattern**: Each section has master field → populate all → search all
- **Staggered Execution**: 150ms delays between search launches to prevent popup blocking
- **Custom Engine System**: User-defined engines stored in LocalStorage with JSON structure
- **Gradient Theming**: Each category has unique color schemes and platform branding

## Key Dependencies

### Core Requirements (requirements.txt)
- `flask>=2.3.0` - Web framework for serving the application
- `requests>=2.31.0` - HTTP library (minimal usage, mainly for future API integration)

### Frontend Dependencies (CDN)
- Font Awesome 6.4.0 - Icons for UI elements
- No JavaScript frameworks - Pure vanilla JS for maximum compatibility

## File Structure & Responsibilities

```
osint-search-new/
├── app.py                 # Flask server (minimal routes)
├── requirements.txt       # Python dependencies
├── __init__.py           # Package metadata and documentation
├── README.md             # User documentation
├── CLAUDE.md             # Developer guidance (this file)
├── templates/
│   └── index.html        # Complete SPA with all 16 sections
└── static/
    ├── css/
    │   └── style.css     # Complete styling system
    └── js/
        └── script.js     # All JavaScript functionality
```

## Testing Strategy

### Manual Testing Checklist
1. **Tab Navigation**: Verify all 16 tabs switch correctly
2. **Master Search**: Test populate all functionality in each section
3. **Search All**: Verify staggered launching works without popup blocking
4. **Custom Engines**: Test add/remove/display of custom engines
5. **Responsive Design**: Test on mobile/tablet layouts
6. **LocalStorage**: Verify persistence across browser sessions
7. **Error Handling**: Test validation and user feedback

### Browser Compatibility
- Modern browsers with ES6+ support
- JavaScript enabled required
- LocalStorage support required
- Popup blocking may affect search functionality (handled with staggered timing)

## Development Guidelines

### Adding New OSINT Categories
1. **HTML**: Add tab button and content section to `templates/index.html`
2. **CSS**: Add category-specific styling (gradient colors, theme)
3. **JavaScript**: 
   - Add section to `loadCustomEngines()` sections array
   - Create `search[Category]()` and `searchAll[Category]()` functions
   - Follow existing patterns for consistency
4. **Custom Engines**: Add to dropdown options in engine manager

### Code Conventions
- **JavaScript**: Vanilla ES6+, no frameworks
- **CSS**: Grid/Flexbox responsive design, gradient themes
- **HTML**: Semantic structure, accessibility considerations
- **Naming**: camelCase for JavaScript, kebab-case for CSS/HTML

### Search Engine Integration Pattern
```javascript
function searchCategory() {
    const query = document.getElementById('category-search').value;
    const searches = [
        () => window.open('https://example.com/search?q=' + encodeURIComponent(query), '_blank'),
        // ... more engines
        ...getCustomEngineSearches('category', query)  // Include custom engines
    ];
    
    // Staggered execution to prevent popup blocking
    searches.forEach((search, index) => {
        setTimeout(search, index * 150);
    });
}
```

## OSINT Categories & Tool Counts

### Current Implementation (16 Categories, 450+ Tools)
1. **Social Media** - Facebook (20+), Twitter (15+), Instagram (12+), LinkedIn (25+)
2. **Person Search** - Username (40+), Name (30+) 
3. **Contact Info** - Email (35+), Phone (50+), Address
4. **Media** - Images (40+), Videos
5. **Technical** - Domain (85+), IP Address
6. **Breaches & Leaks** (35+)
7. **Documents** (30+)  
8. **Phishing/Suspicious Email** (45+)
9. **Threat Hunting** (15+)
10. **Hashes** (3+)
11. **Sandbox** (8+)
12. **OSINT Frameworks** (40+)
13. **Photos** (40+)
14. **Faces** (17+)
15. **Geolocation** (4)
16. **Pastes** (25+)

## Security & Ethics Guidelines

### Code Security
- No sensitive data storage (everything client-side)
- No API keys or credentials in code
- Input validation for custom engines
- XSS prevention with proper encoding

### OSINT Ethics
- Tool designed for defensive security research only
- Users responsible for legal compliance
- Privacy rights must be respected
- Proper authorization required for investigations

## Maintenance Notes

### Regular Updates Needed
- Update broken/deprecated OSINT platform URLs
- Add new OSINT tools as they become available  
- Monitor for platform changes that break search functionality
- Update dependencies for security patches

### Performance Considerations
- Large HTML file (~2000 lines) but loads quickly
- JavaScript is vanilla and lightweight
- CSS uses efficient Grid/Flexbox layouts
- Staggered timing prevents browser overload

## Troubleshooting

### Common Issues
- **Popup Blocking**: Increase delays in staggered execution
- **Missing Icons**: Check Font Awesome CDN connectivity
- **Custom Engines Not Saving**: Verify LocalStorage permissions
- **Tab Not Switching**: Check JavaScript console for errors
- **Mobile Layout**: Verify responsive CSS breakpoints

### Debug Mode
Run Flask in debug mode for development:
```bash
# app.py already has debug=True for development
python app.py
```

## Future Enhancement Ideas

### Technical Improvements
- API integration for automated data collection
- Result aggregation and analysis dashboard
- Export capabilities (PDF, CSV, JSON)
- User authentication and case management
- Database integration for search history
- Advanced filtering and search operators

### OSINT Capabilities  
- Add more specialized categories (Cryptocurrency, Dark Web, etc.)
- Integration with threat intelligence feeds
- Automated report generation
- Collaboration features for team investigations
- Integration with security orchestration platforms

## Important Files to Never Modify Carelessly

- `templates/index.html` - Core application structure (2000+ lines)
- `static/js/script.js` - All functionality (1900+ lines) 
- `static/css/style.css` - Complete styling system (600+ lines)

Always test thoroughly after modifications to these core files.