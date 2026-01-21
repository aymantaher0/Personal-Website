# Language Switching Guide

## Overview
The website now supports dynamic language switching between English and Arabic using CSS for RTL layout and JavaScript for content translation.

## How It Works

### 1. CSS-Based RTL Layout
- `style-rtl.css` contains all RTL-specific styles
- Applied automatically when language is set to Arabic
- Uses `dir="rtl"` on the `<html>` and `<body>` tags

### 2. JavaScript Translation System
- `language.js` manages language switching
- Translations stored in JavaScript object
- Uses `data-i18n` attributes on HTML elements
- Automatically saves language preference to localStorage

### 3. Adding Translations to Pages

To make content translatable, add `data-i18n` attribute:

```html
<!-- Navigation Example -->
<a class="nav-link" href="index.html" data-i18n="nav.home">Home</a>
<a class="nav-link" href="about.html" data-i18n="nav.about">About Us</a>

<!-- Hero Section Example -->
<h1 data-i18n="hero.title">Always <span>With You</span></h1>
<p data-i18n="hero.subtitle">Anytime, Anywhere</p>

<!-- Button Example -->
<a href="#" class="btn-primary-custom" data-i18n="common.learnMore">Learn More</a>
```

### 4. Adding New Translations

Edit `assets/js/language.js` and add translations to both `en` and `ar` objects:

```javascript
const translations = {
    en: {
        'my.newkey': 'English Text',
        // ... more translations
    },
    ar: {
        'my.newkey': 'نص عربي',
        // ... more translations
    }
};
```

## Usage

### For Users
1. Click the **AR** button in navigation to switch to Arabic
2. Click the **EN** button to switch back to English
3. Language preference is saved automatically

### For Developers

#### Step 1: Add data-i18n to Elements
```html
<div class="section-title">
    <div class="subtitle" data-i18n="services.subtitle">OUR SOLUTIONS</div>
    <h2 data-i18n="services.title">WE ARE EXPERT IN</h2>
</div>
```

#### Step 2: Add Translations
In `assets/js/language.js`:
```javascript
'services.subtitle': 'OUR SOLUTIONS',  // English
'services.title': 'WE ARE EXPERT IN',

'services.subtitle': 'حلولنا',  // Arabic
'services.title': 'نحن خبراء في',
```

#### Step 3: Test
- Open the page
- Click AR button
- Content should switch to Arabic
- Layout should change to RTL

## Translation Keys Structure

```
nav.*           - Navigation menu items
hero.*          - Hero section content
common.*        - Common buttons and labels
services.*      - Services section
about.*         - About section
blog.*          - Blog section
contact.*       - Contact page
footer.*        - Footer content
breadcrumb.*    - Breadcrumb navigation
```

## RTL CSS Customization

The `style-rtl.css` file handles:
- Text direction (right-to-left)
- Reversed flex layouts
- Mirrored margins/padding
- Icon positioning
- Navigation alignment
- Form layouts

To add custom RTL styles:
```css
body[dir="rtl"] .your-element {
    /* RTL-specific styles */
    text-align: right;
    margin-right: 0;
    margin-left: 20px;
}
```

## Font Support

- **English**: Poppins (Google Fonts)
- **Arabic**: Cairo (Google Fonts) - loaded dynamically

## Browser Compatibility

- Chrome, Firefox, Safari, Edge (latest versions)
- Mobile browsers fully supported
- localStorage used for preference persistence

## Troubleshooting

### Content Not Translating
1. Check `data-i18n` attribute is present
2. Verify translation key exists in `language.js`
3. Check browser console for errors

### RTL Layout Issues
1. Ensure `style-rtl.css` is loaded after `style.css`
2. Check `dir="rtl"` is set on body
3. Inspect CSS specificity

### Language Not Persisting
1. Check localStorage is enabled
2. Verify language.js is loaded
3. Check for JavaScript errors

## Future Enhancements

- [ ] Add more translation keys for all page content
- [ ] Implement translation management system
- [ ] Add language selector in footer
- [ ] Support additional languages
- [ ] Create translation export/import tools

## Complete Integration Example

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <link rel="stylesheet" href="assets/css/style.css">
    <link rel="stylesheet" href="assets/css/style-rtl.css">
</head>
<body>
    <nav>
        <a href="#" data-i18n="nav.home">Home</a>
        <button class="btn-ar" onclick="toggleLanguage()">AR</button>
    </nav>
    
    <section>
        <h1 data-i18n="hero.title">Always With You</h1>
        <p data-i18n="hero.subtitle">Anytime, Anywhere</p>
    </section>
    
    <script src="assets/js/language.js"></script>
    <script src="assets/js/main.js"></script>
</body>
</html>
```

## Quick Start for Pages

To make any page support language switching:

1. Include CSS files (both style.css and style-rtl.css)
2. Include language.js before main.js
3. Add data-i18n attributes to translateable content
4. Ensure AR/EN button uses `onclick="toggleLanguage()"`

That's it! The page now supports dynamic language switching.
