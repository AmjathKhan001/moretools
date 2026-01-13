// Tool data structure
const tools = [
    {
        id: 'image-to-png',
        name: 'Image to PNG Converter',
        category: 'Image Tools',
        description: 'Convert your images to PNG format with high quality.',
        icon: 'fa-image',
        url: 'tools/image-to-png.html'
    },
    {
        id: 'image-to-jpg',
        name: 'Image to JPG Converter',
        category: 'Image Tools',
        description: 'Convert your images to JPG format with customizable quality settings.',
        icon: 'fa-image',
        url: 'tools/image-to-jpg.html'
    },
    {
        id: 'word-counter',
        name: 'Word Counter',
        category: 'Text Tools',
        description: 'Count words, characters, sentences, and paragraphs in your text.',
        icon: 'fa-font',
        url: 'tools/word-counter.html'
    },
    {
        id: 'percentage-calculator',
        name: 'Percentage Calculator',
        category: 'Calculators',
        description: 'Calculate percentages, percentage changes, and percentage differences.',
        icon: 'fa-calculator',
        url: 'tools/percentage-calculator.html'
    },
    {
        id: 'meta-tag-generator',
        name: 'Meta Tag Generator',
        category: 'SEO Tools',
        description: 'Generate comprehensive meta tags for your website including Open Graph and Twitter Card tags.',
        icon: 'fa-tags',
        url: 'tools/meta-tag-generator.html'
    },
    {
        id: 'keyword-density',
        name: 'Keyword Density Checker',
        category: 'SEO Tools',
        description: 'Analyze keyword density in your text to optimize it for SEO.',
        icon: 'fa-search',
        url: 'tools/keyword-density.html'
    },
    {
        id: 'json-formatter',
        name: 'JSON Formatter',
        category: 'Developer Tools',
        description: 'Format, validate, and minify your JSON data with syntax highlighting.',
        icon: 'fa-code',
        url: 'tools/json-formatter.html'
    },
    {
        id: 'length-converter',
        name: 'Length Converter',
        category: 'Unit Converters',
        description: 'Convert between different units of length including metric and imperial units.',
        icon: 'fa-ruler',
        url: 'tools/length-converter.html'
    },
    {
        id: 'password-generator',
        name: 'Password Generator',
        category: 'Security Tools',
        description: 'Generate strong, secure passwords with customizable options.',
        icon: 'fa-key',
        url: 'tools/password-generator.html'
    },
    {
        id: 'css-minifier',
        name: 'CSS Minifier',
        category: 'Developer Tools',
        description: 'Minify and format your CSS code to reduce file size and improve loading times.',
        icon: 'fa-compress-alt',
        url: 'tools/css-minifier.html'
    },
    {
        id: 'weight-converter',
        name: 'Weight Converter',
        category: 'Unit Converters',
        description: 'Convert between different units of weight including metric and imperial units.',
        icon: 'fa-weight',
        url: 'tools/weight-converter.html'
    },
    {
        id: 'temperature-converter',
        name: 'Temperature Converter',
        category: 'Unit Converters',
        description: 'Convert between different temperature scales including Celsius, Fahrenheit, Kelvin, and Rankine.',
        icon: 'fa-thermometer-half',
        url: 'tools/temperature-converter.html'
    },
    {
        id: 'md5-hash',
        name: 'MD5 Hash Generator',
        category: 'Security Tools',
        description: 'Generate MD5 hash values from text or files for file integrity checks.',
        icon: 'fa-hashtag',
        url: 'tools/md5-hash.html'
    },
    {
        id: 'area-converter',
        name: 'Area Converter',
        category: 'Unit Converters',
        description: 'Convert between different units of area including metric and imperial units.',
        icon: 'fa-ruler-combined',
        url: 'tools/area-converter.html'
    },
    {
        id: 'base64-encoder',
        name: 'Base64 Encoder/Decoder',
        category: 'Security Tools',
        description: 'Encode or decode text and files using Base64 encoding format.',
        icon: 'fa-exchange-alt',
        url: 'tools/base64-encoder.html'
    },
    {
        id: 'html-to-markdown',
        name: 'HTML to Markdown Converter',
        category: 'Developer Tools',
        description: 'Convert HTML code to Markdown format with customizable options.',
        icon: 'fa-code',
        url: 'tools/html-to-markdown.html'
    },
    {
        id: 'ssl-checker',
        name: 'SSL Certificate Checker',
        category: 'Security Tools',
        description: 'Check the SSL certificate of any website to verify its validity and security features.',
        icon: 'fa-shield-alt',
        url: 'tools/ssl-checker.html'
    },
    {
        id: 'regex-tester',
        name: 'Regular Expression Tester',
        category: 'Developer Tools',
        description: 'Test and debug regular expressions with real-time highlighting and detailed match information.',
        icon: 'fa-search-plus',
        url: 'tools/regex-tester.html'
    },
    {
        id: 'volume-converter',
        name: 'Volume Converter',
        category: 'Unit Converters',
        description: 'Convert between different units of volume including metric, imperial, and liquid measures.',
        icon: 'fa-flask',
        url: 'tools/volume-converter.html'
    },
    {
        id: 'time-converter',
        name: 'Time Converter',
        category: 'Unit Converters',
        description: 'Convert between different units of time from nanoseconds to centuries.',
        icon: 'fa-clock',
        url: 'tools/time-converter.html'
    },
    {
        id: 'speed-converter',
        name: 'Speed Converter',
        category: 'Unit Converters',
        description: 'Convert between different units of speed including km/h, mph, knots, and Mach.',
        icon: 'fa-tachometer-alt',
        url: 'tools/speed-converter.html'
    },
    {
        id: 'data-size-converter',
        name: 'Data Size Converter',
        category: 'Unit Converters',
        description: 'Convert between different units of digital storage with binary and decimal options.',
        icon: 'fa-database',
        url: 'tools/data-size-converter.html'
    },
    {
        id: 'sha256-generator',
        name: 'SHA-256 Hash Generator',
        category: 'Security Tools',
        description: 'Generate SHA-256 hash values from text or files for enhanced security.',
        icon: 'fa-hashtag',
        url: 'tools/sha256-generator.html'
    },
    {
        id: 'url-encoder',
        name: 'URL Encoder/Decoder',
        category: 'Developer Tools',
        description: 'Encode or decode URLs and URL components for safe transmission in web applications.',
        icon: 'fa-link',
        url: 'tools/url-encoder.html'
    },
    {
        id: 'html-minifier',
        name: 'HTML Minifier',
        category: 'Developer Tools',
        description: 'Minify HTML code to reduce file size and improve loading times for web pages.',
        icon: 'fa-compress-alt',
        url: 'tools/html-minifier.html'
    },
    {
        id: 'qr-code-generator',
        name: 'QR Code Generator',
        category: 'Developer Tools',
        description: 'Create customized QR codes for text, URLs, contact information, WiFi networks, and more.',
        icon: 'fa-qrcode',
        url: 'tools/qr-code-generator.html'
    },
    {
        id: 'loan-calculator',
        name: 'Loan Calculator',
        category: 'Calculators',
        description: 'Calculate loan payments, total interest costs, and view detailed amortization schedules.',
        icon: 'fa-calculator',
        url: 'tools/loan-calculator.html'
    },
    {
        id: 'random-number-generator',
        name: 'Random Number Generator',
        category: 'Calculators',
        description: 'Generate random numbers with customizable range, decimal places, and sorting options.',
        icon: 'fa-random',
        url: 'tools/random-number-generator.html'
    },
    {
        id: 'text-diff-checker',
        name: 'Text Diff Checker',
        category: 'Text Tools',
        description: 'Compare two text samples and identify the differences with highlighted additions and deletions.',
        icon: 'fa-exchange-alt',
        url: 'tools/text-diff-checker.html'
    },
    {
        id: 'color-picker',
        name: 'Color Picker & Converter',
        category: 'Developer Tools',
        description: 'Select colors and convert between HEX, RGB, HSL formats with accessibility checking.',
        icon: 'fa-palette',
        url: 'tools/color-picker.html'
    },
    {
        id: 'uuid-generator',
        name: 'UUID Generator',
        category: 'Developer Tools',
        description: 'Generate universally unique identifiers (UUIDs) in various versions and formats.',
        icon: 'fa-fingerprint',
        url: 'tools/uuid-generator.html'
    },
    {
        id: 'character-counter',
        name: 'Character Counter',
        category: 'Text Tools',
        description: 'Analyze text with detailed statistics on characters, words, sentences, and frequency analysis.',
        icon: 'fa-text-width',
        url: 'tools/character-counter.html'
    },
    {
        id: 'csv-to-json-converter',
        name: 'CSV to JSON Converter',
        category: 'Developer Tools',
        description: 'Convert CSV data to JSON format with customizable delimiter options and data type parsing.',
        icon: 'fa-file-code',
        url: 'tools/csv-to-json-converter.html'
    },
    {
        id: 'html-entity-encoder',
        name: 'HTML Entity Encoder/Decoder',
        category: 'Developer Tools',
        description: 'Convert text to HTML entities and vice versa with options for different encoding formats.',
        icon: 'fa-code',
        url: 'tools/html-entity-encoder.html'
    },
    {
        id: 'javascript-minifier',
        name: 'JavaScript Minifier & Beautifier',
        category: 'Developer Tools',
        description: 'Minify JavaScript code to reduce file size or beautify it to improve readability with customizable options.',
        icon: 'fa-js',
        url: 'tools/javascript-minifier.html'
    },
    {
        id: 'mortgage-calculator',
        name: 'Mortgage Calculator',
        category: 'Calculators',
        description: 'Calculate mortgage payments, total interest, and view amortization schedule with customizable loan terms.',
        icon: 'fa-home',
        url: 'tools/mortgage-calculator.html'
    },
    {
        id: 'json-to-csv-converter',
        name: 'JSON to CSV Converter',
        category: 'Developer Tools',
        description: 'Transform JSON data into CSV format with options for nested objects, custom delimiters, and field formatting.',
        icon: 'fa-exchange-alt',
        url: 'tools/json-to-csv-converter.html'
    },
    {
        id: 'css-beautifier',
        name: 'CSS Beautifier',
        category: 'Developer Tools',
        description: 'Format and beautify CSS code to improve readability with customizable indentation and formatting options.',
        icon: 'fa-paint-brush',
        url: 'tools/css-beautifier.html'
    },
    {
        id: 'time-zone-converter',
        name: 'Time Zone Converter',
        category: 'Calculators',
        description: 'Convert times between different time zones around the world with support for DST and a world clock feature.',
        icon: 'fa-globe',
        url: 'tools/time-zone-converter.html'
    }
    // Add more tools here...
];

// Load header and footer components
document.addEventListener('DOMContentLoaded', function() {
    // Load header
    fetch('components/header.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('header-placeholder').innerHTML = data;
        });

    // Load footer
    fetch('components/footer.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('footer-placeholder').innerHTML = data;
        });

    // Initialize tool grid
    initializeToolGrid();
});

// Initialize tool grid
function initializeToolGrid() {
    const toolsGrid = document.getElementById('toolsGrid');
    if (!toolsGrid) return;

    tools.forEach(tool => {
        const toolCard = createToolCard(tool);
        toolsGrid.appendChild(toolCard);
    });
}

// Create tool card element
function createToolCard(tool) {
    const col = document.createElement('div');
    col.className = 'col-md-4 col-sm-6 mb-4';
    
    col.innerHTML = `
        <div class="tool-card">
            <i class="fas ${tool.icon} mb-3 text-primary"></i>
            <h3>${tool.name}</h3>
            <p>${tool.description}</p>
            <a href="${tool.url}" class="btn btn-primary">Use Tool</a>
        </div>
    `;
    
    return col;
}

// Search functionality
const searchInput = document.getElementById('toolSearch');
if (searchInput) {
    searchInput.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        const toolCards = document.querySelectorAll('.tool-card');
        
        toolCards.forEach(card => {
            const toolName = card.querySelector('h3').textContent.toLowerCase();
            const toolDesc = card.querySelector('p').textContent.toLowerCase();
            
            if (toolName.includes(searchTerm) || toolDesc.includes(searchTerm)) {
                card.closest('.col-md-4').style.display = '';
            } else {
                card.closest('.col-md-4').style.display = 'none';
            }
        });
    });
}

// Category filter functionality
document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', function() {
        const category = this.querySelector('h3').textContent;
        filterToolsByCategory(category);
    });
});

function filterToolsByCategory(category) {
    const toolCards = document.querySelectorAll('.tool-card');
    
    toolCards.forEach(card => {
        const toolCategory = card.dataset.category;
        if (category === 'All Tools' || toolCategory === category) {
            card.closest('.col-md-4').style.display = '';
        } else {
            card.closest('.col-md-4').style.display = 'none';
        }
    });
}

// Ad loading functionality
function loadAds() {
    // Add your ad loading logic here
    // Example: Google AdSense code
    const adContainer = document.querySelector('.ad-container');
    if (adContainer) {
        // Replace with actual ad code
        adContainer.innerHTML = `
            <div class="ad-placeholder">
                <p>Advertisement Space</p>
                <small>Ad will be loaded here</small>
            </div>
        `;
    }
}

// Initialize ads
loadAds(); 