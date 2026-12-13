// Tab switching functionality
document.addEventListener('DOMContentLoaded', function() {
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabName = button.getAttribute('data-tab');
            
            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            button.classList.add('active');
            document.getElementById(tabName).classList.add('active');
        });
    });
    
    // Add settings tab switching
    const settingsTabs = document.querySelectorAll('.settings-tab');
    settingsTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const tabName = tab.getAttribute('data-settings-tab');
            
            // Remove active class from all tabs and panels
            settingsTabs.forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.settings-panel').forEach(panel => {
                panel.classList.remove('active');
            });
            
            // Add active class to clicked tab and corresponding panel
            tab.classList.add('active');
            document.getElementById(tabName).classList.add('active');
            
            // Load content based on tab
            if (tabName === 'hidden-engines') {
                loadHiddenEngines();
            } else {
                loadEnginesList();
            }
        });
    });
    
    // Load custom search engines on page load
    loadCustomEngines();
});

// Custom Search Engines Management
let customEngines = JSON.parse(localStorage.getItem('customSearchEngines')) || {};

function addCustomEngine(section) {
    const nameInput = document.getElementById(`${section}-custom-name`);
    const urlInput = document.getElementById(`${section}-custom-url`);
    
    const name = nameInput.value.trim();
    const url = urlInput.value.trim();
    
    if (!name || !url) {
        showError('Please enter both engine name and URL');
        return;
    }
    
    if (!url.includes('{QUERY}')) {
        showError('URL must contain {QUERY} placeholder');
        return;
    }
    
    // Initialize section if it doesn't exist
    if (!customEngines[section]) {
        customEngines[section] = [];
    }
    
    // Check if engine with same name already exists
    if (customEngines[section].some(engine => engine.name === name)) {
        showError('Engine with this name already exists');
        return;
    }
    
    // Add the custom engine
    customEngines[section].push({ name, url });
    
    // Save to localStorage
    localStorage.setItem('customSearchEngines', JSON.stringify(customEngines));
    
    // Clear inputs
    nameInput.value = '';
    urlInput.value = '';
    
    // Refresh display
    displayCustomEngines(section);
    
    showSuccess(`Custom search engine "${name}" added to ${section} section`);
}

// Centralized Custom Engine Manager Functions
function toggleCustomEngineManager() {
    console.log('Toggling custom engine manager...');
    const content = document.getElementById('custom-engine-content');
    const toggle = document.getElementById('engine-manager-toggle');
    
    if (!content) {
        console.error('custom-engine-content not found!');
        return;
    }
    
    if (content.classList.contains('expanded')) {
        content.classList.remove('expanded');
        toggle.classList.remove('expanded');
    } else {
        content.classList.add('expanded');
        toggle.classList.add('expanded');
        displayAllCustomEngines();
    }
}

function addCustomEngineFromManager() {
    const nameInput = document.getElementById('custom-engine-name');
    const sectionSelect = document.getElementById('custom-engine-section');
    const urlInput = document.getElementById('custom-engine-url');
    
    const name = nameInput.value.trim();
    const section = sectionSelect.value;
    const url = urlInput.value.trim();
    
    if (!name) {
        showError('Please enter an engine name');
        return;
    }
    
    if (!section) {
        showError('Please select a section');
        return;
    }
    
    if (!url) {
        showError('Please enter a search URL');
        return;
    }
    
    if (!url.includes('{QUERY}')) {
        showError('URL must contain {QUERY} placeholder');
        return;
    }
    
    // Initialize section if it doesn't exist
    if (!customEngines[section]) {
        customEngines[section] = [];
    }
    
    // Check if engine with same name already exists in this section
    if (customEngines[section].some(engine => engine.name === name)) {
        showError('Engine with this name already exists in this section');
        return;
    }
    
    // Add the custom engine
    customEngines[section].push({ name, url });
    
    // Save to localStorage
    localStorage.setItem('customSearchEngines', JSON.stringify(customEngines));
    
    // Clear inputs
    nameInput.value = '';
    sectionSelect.value = '';
    urlInput.value = '';
    
    // Refresh display
    displayAllCustomEngines();
    
    showSuccess(`Custom search engine "${name}" added to ${section} section`);
}

function displayAllCustomEngines() {
    const container = document.getElementById('all-custom-engines');
    if (!container) return;
    
    const sections = ['facebook', 'twitter', 'instagram', 'linkedin', 'username', 'name', 'email', 'phone', 'address', 'domain', 'ip', 'image', 'video', 'paste', 'leaks', 'documents'];
    let html = '';
    
    sections.forEach(section => {
        const engines = customEngines[section] || [];
        if (engines.length > 0) {
            html += `
                <div class="section-engines">
                    <div class="section-title">${section}</div>
                    ${engines.map((engine, index) => `
                        <div class="engine-item">
                            <div class="engine-info">
                                <div class="engine-name">${engine.name}</div>
                                <div class="engine-url">${engine.url}</div>
                            </div>
                            <button onclick="removeCustomEngineFromManager('${section}', ${index})" class="remove-engine-btn">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    `).join('')}
                </div>
            `;
        }
    });
    
    if (html === '') {
        html = '<div style="text-align: center; color: #666; padding: 20px;">No custom search engines added yet</div>';
    }
    
    container.innerHTML = html;
}

function removeCustomEngineFromManager(section, index) {
    if (customEngines[section] && customEngines[section][index]) {
        const removedEngine = customEngines[section].splice(index, 1)[0];
        localStorage.setItem('customSearchEngines', JSON.stringify(customEngines));
        displayAllCustomEngines();
        showSuccess(`Removed custom engine "${removedEngine.name}" from ${section} section`);
    }
}

function removeCustomEngine(section, index) {
    if (customEngines[section] && customEngines[section][index]) {
        const removedEngine = customEngines[section].splice(index, 1)[0];
        localStorage.setItem('customSearchEngines', JSON.stringify(customEngines));
        displayCustomEngines(section);
        showSuccess(`Removed custom engine "${removedEngine.name}"`);
    }
}

function displayCustomEngines(section) {
    const container = document.getElementById(`${section}-custom-engines`);
    if (!container) return;
    
    const engines = customEngines[section] || [];
    
    if (engines.length === 0) {
        container.innerHTML = '';
        return;
    }
    
    container.innerHTML = engines.map((engine, index) => `
        <div style="display: flex; align-items: center; justify-content: space-between; padding: 4px 8px; background: #e9ecef; border-radius: 4px; margin-bottom: 4px;">
            <span style="font-size: 12px; font-weight: 500;">${engine.name}</span>
            <button onclick="removeCustomEngine('${section}', ${index})" style="padding: 2px 6px; background: #dc3545; color: white; border: none; border-radius: 3px; font-size: 10px; cursor: pointer;">×</button>
        </div>
    `).join('');
}

function loadCustomEngines() {
    const sections = ['facebook', 'twitter', 'instagram', 'linkedin', 'username', 'name', 'email', 'phone', 'address', 'domain', 'ip', 'image', 'video', 'paste', 'phishing', 'threat-hunting', 'hashes', 'sandbox', 'osint-frameworks', 'photos', 'faces', 'geolocation', 'leaks', 'documents'];
    sections.forEach(section => {
        displayCustomEngines(section);
    });
}


function addCustomEnginesAndExecute(section, searches, query, sectionName) {
    // Add custom engines to the searches array
    const customSearches = getCustomEngineSearches(section, query);
    const allSearches = [...searches, ...customSearches];
    
    // Execute all searches
    allSearches.forEach((search, index) => {
        setTimeout(search, index * 150);
    });
    
    // Show success message
    const customCount = customSearches.length;
    const totalCount = allSearches.length;
    const builtinCount = searches.length;
    
    if (customCount > 0) {
        showSuccess(`Opening ${totalCount} ${sectionName} search engines (${builtinCount} built-in + ${customCount} custom) for: ${query}`);
    } else {
        showSuccess(`Opening ${totalCount} ${sectionName} search engines for: ${query}`);
    }
}

// Search Engine URLs and configurations
const searchEngines = {
    facebook: {
        google: 'https://www.google.com/search?q=site:facebook.com+',
        bing: 'https://www.bing.com/search?q=site:facebook.com+',
        duckduckgo: 'https://duckduckgo.com/?q=site:facebook.com+',
        yandex: 'https://yandex.com/search/?text=site:facebook.com+',
        direct: 'https://www.facebook.com/search/top/?q='
    },
    twitter: {
        google: 'https://www.google.com/search?q=site:twitter.com+',
        bing: 'https://www.bing.com/search?q=site:twitter.com+',
        direct: 'https://twitter.com/search?q=',
        nitter: 'https://nitter.net/search?q='
    },
    instagram: {
        google: 'https://www.google.com/search?q=site:instagram.com+',
        bing: 'https://www.bing.com/search?q=site:instagram.com+',
        direct: 'https://www.instagram.com/',
        picuki: 'https://www.picuki.com/search/'
    },
    username: {
        namechk: 'https://namechk.com/',
        knowem: 'https://knowem.com/checkusernames.php?u=',
        namecheckup: 'https://namecheckup.com/',
        checkusernames: 'https://checkusernames.com/',
        sherlock: 'https://sherlock-project.github.io/'
    },
    email: {
        google: 'https://www.google.com/search?q=',
        haveibeenpwned: 'https://haveibeenpwned.com/account/',
        emailrep: 'https://emailrep.io/',
        hunter: 'https://hunter.io/email-verifier/',
        truecaller: 'https://www.truecaller.com/search/'
    },
    phone: {
        google: 'https://www.google.com/search?q=',
        truecaller: 'https://www.truecaller.com/search/',
        whocalld: 'https://whocalld.com/+',
        sync: 'https://sync.me/',
        numverify: 'http://numverify.com/'
    },
    domain: {
        whois: 'https://www.whois.com/whois/',
        dnsdumpster: 'https://dnsdumpster.com/',
        securitytrails: 'https://securitytrails.com/domain/',
        shodan: 'https://www.shodan.io/search?query=',
        censys: 'https://search.censys.io/search?resource=hosts&q=',
        virustotal: 'https://www.virustotal.com/gui/domain/'
    },
    ip: {
        shodan: 'https://www.shodan.io/host/',
        censys: 'https://search.censys.io/hosts/',
        abuseipdb: 'https://www.abuseipdb.com/check/',
        ipinfo: 'https://ipinfo.io/',
        virustotal: 'https://www.virustotal.com/gui/ip-address/',
        greynoise: 'https://viz.greynoise.io/ip/'
    },
    pastes: {
        google: 'https://www.google.com/search?q=site:pastebin.com+',
        pastebin: 'https://pastebin.com/search?q=',
        gist: 'https://gist.github.com/search?q=',
        ghostbin: 'https://ghostbin.com/search?q=',
        justpaste: 'https://justpaste.it/search?q='
    },
    images: {
        google: 'https://images.google.com/searchbyimage?image_url=',
        tineye: 'https://tineye.com/search?url=',
        yandex: 'https://yandex.com/images/search?rpt=imageview&url=',
        bing: 'https://www.bing.com/images/search?q='
    }
};

// Populate all search fields in a section
function populateAll(section, value) {
    const inputs = document.querySelectorAll(`#${section} input[type="text"], #${section} input[type="email"], #${section} input[type="tel"]`);
    inputs.forEach(input => {
        if (!input.id.includes('master')) {
            input.value = value;
        }
    });
}

// Search all engines in a section
function searchAll(section, query) {
    if (!query) {
        showError('Please enter a search query');
        return;
    }
    
    const engines = searchEngines[section];
    if (!engines) {
        showError('Search engines not configured for this section');
        return;
    }
    
    // Open each search engine in a new tab
    Object.keys(engines).forEach((engine, index) => {
        setTimeout(() => {
            const url = engines[engine] + encodeURIComponent(query);
            window.open(url, '_blank');
        }, index * 200); // Stagger the opening to avoid popup blocking
    });
    
    showSuccess(`Searching ${Object.keys(engines).length} search engines for: ${query}`);
}

// Individual search functions
function searchFacebook() {
    const query = document.getElementById('facebook-search').value;
    if (!query) {
        showError('Please enter a Facebook username, user ID, or search term');
        return;
    }
    
    // Open ALL Facebook search engines with delays to avoid popup blocking
    const searches = [
        // Profile Information
        () => window.open('https://www.facebook.com/' + query, '_blank'),
        () => window.open('https://www.facebook.com/' + query + '/about', '_blank'),
        () => window.open('https://www.facebook.com/' + query + '/about?section=work', '_blank'),
        () => window.open('https://www.facebook.com/' + query + '/about?section=education', '_blank'),
        () => window.open('https://www.facebook.com/' + query + '/about?section=living', '_blank'),
        () => window.open('https://www.facebook.com/' + query + '/about?section=contact-info', '_blank'),
        () => window.open('https://www.facebook.com/' + query + '/about?section=basic-info', '_blank'),
        () => window.open('https://www.facebook.com/' + query + '/about?section=relationship', '_blank'),
        () => window.open('https://www.facebook.com/' + query + '/about?section=family', '_blank'),
        () => window.open('https://www.facebook.com/' + query + '/about?section=bio', '_blank'),
        () => window.open('https://www.facebook.com/' + query + '/about?section=year-overviews', '_blank'),
        
        // Social Connections
        () => window.open('https://www.facebook.com/' + query + '/friends', '_blank'),
        () => window.open('https://www.facebook.com/' + query + '/following', '_blank'),
        () => window.open('https://www.facebook.com/' + query + '/followers', '_blank'),
        
        // Media Content
        () => window.open('https://www.facebook.com/' + query + '/photos', '_blank'),
        () => window.open('https://www.facebook.com/' + query + '/photos_albums', '_blank'),
        () => window.open('https://www.facebook.com/' + query + '/videos', '_blank'),
        () => window.open('https://www.facebook.com/' + query + '/reels_tab', '_blank'),
        
        // Places & Activities
        () => window.open('https://www.facebook.com/' + query + '/places_visited', '_blank'),
        () => window.open('https://www.facebook.com/' + query + '/map', '_blank'),
        () => window.open('https://www.facebook.com/' + query + '/places_recent', '_blank'),
        () => window.open('https://www.facebook.com/' + query + '/events', '_blank'),
        
        // Interests
        () => window.open('https://www.facebook.com/' + query + '/sports', '_blank'),
        () => window.open('https://www.facebook.com/' + query + '/music', '_blank'),
        () => window.open('https://www.facebook.com/' + query + '/movies', '_blank'),
        () => window.open('https://www.facebook.com/' + query + '/tv', '_blank'),
        () => window.open('https://www.facebook.com/' + query + '/books', '_blank'),
        () => window.open('https://www.facebook.com/' + query + '/games', '_blank'),
        () => window.open('https://www.facebook.com/' + query + '/likes', '_blank'),
        
        // Reviews & Notes
        () => window.open('https://www.facebook.com/' + query + '/reviews', '_blank'),
        () => window.open('https://www.facebook.com/' + query + '/reviews_given', '_blank'),
        () => window.open('https://www.facebook.com/' + query + '/reviews_written', '_blank'),
        () => window.open('https://www.facebook.com/' + query + '/notes', '_blank'),
        () => window.open('https://www.facebook.com/' + query + '/did_you_know', '_blank'),
        
        // General Search
        () => window.open('https://www.facebook.com/search/top/?q=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.facebook.com/search/posts/?q=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.facebook.com/search/people/?q=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.facebook.com/search/photos/?q=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.facebook.com/search/videos/?q=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.facebook.com/search/marketplace/?q=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.facebook.com/search/pages/?q=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.facebook.com/search/places/?q=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.facebook.com/search/groups/?q=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.facebook.com/search/apps/?q=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.facebook.com/search/events/?q=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.facebook.com/search/links/?q=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.facebook.com/watch/search/?q=' + encodeURIComponent(query), '_blank'),
        
        // External Search
        () => window.open('https://www.google.com/search?q=site:facebook.com+' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.bing.com/search?q=site:facebook.com+' + encodeURIComponent(query), '_blank'),
        () => window.open('https://duckduckgo.com/?q=site:facebook.com+' + encodeURIComponent(query), '_blank'),
        () => window.open('https://yandex.com/search/?text=site:facebook.com+' + encodeURIComponent(query), '_blank'),
        
        // Add custom search engines
        ...getCustomEngineSearches('facebook', query)
    ];
    
    searches.forEach((search, index) => {
        setTimeout(search, index * 150); // Reduced delay for faster execution
    });
    
    const customCount = (customEngines.facebook || []).length;
    const totalCount = searches.length;
    showSuccess(`Opening ${totalCount} Facebook search engines (${totalCount - customCount} built-in + ${customCount} custom) for: ${query}`);
}

function searchTwitter() {
    const query = document.getElementById('twitter-search').value;
    if (!query) {
        showError('Please enter a Twitter/X username or search term');
        return;
    }
    
    // Open ALL Twitter search engines with delays to avoid popup blocking
    const searches = [
        // Profile Information
        () => window.open('https://twitter.com/' + query.replace('@', ''), '_blank'),
        () => window.open('https://twitter.com/' + query.replace('@', '') + '/followers', '_blank'),
        () => window.open('https://twitter.com/' + query.replace('@', '') + '/following', '_blank'),
        () => window.open('https://twitter.com/' + query.replace('@', '') + '/likes', '_blank'),
        () => window.open('https://twitter.com/' + query.replace('@', '') + '/lists', '_blank'),
        () => window.open('https://twitter.com/' + query.replace('@', '') + '/moments', '_blank'),
        
        // Media & Content
        () => window.open('https://twitter.com/' + query.replace('@', '') + '/media', '_blank'),
        () => window.open('https://twitter.com/' + query.replace('@', '') + '/with_replies', '_blank'),
        () => window.open('https://twitter.com/search?q=from:' + query.replace('@', '') + '&f=media', '_blank'),
        () => window.open('https://twitter.com/search?q=from:' + query.replace('@', '') + '&f=video', '_blank'),
        
        // Search Functions
        () => window.open('https://twitter.com/search?q=' + encodeURIComponent(query) + '&f=top', '_blank'),
        () => window.open('https://twitter.com/search?q=' + encodeURIComponent(query) + '&f=latest', '_blank'),
        () => window.open('https://twitter.com/search?q=' + encodeURIComponent(query) + '&f=user', '_blank'),
        () => window.open('https://twitter.com/search?q=' + encodeURIComponent(query) + '&f=image', '_blank'),
        () => window.open('https://twitter.com/search?q=' + encodeURIComponent(query) + '&f=video', '_blank'),
        
        // Alternative Frontends
        () => window.open('https://nitter.net/' + query.replace('@', ''), '_blank'),
        () => window.open('https://nitter.net/search?q=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://tweetdeck.twitter.com/', '_blank'),
        () => window.open('https://tweeterid.com/', '_blank'),
        
        // External Search Engines
        () => window.open('https://www.google.com/search?q=site:twitter.com+' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.bing.com/search?q=site:twitter.com+' + encodeURIComponent(query), '_blank'),
        () => window.open('https://duckduckgo.com/?q=site:twitter.com+' + encodeURIComponent(query), '_blank'),
        () => window.open('https://socialbearing.com/search/user/' + query.replace('@', ''), '_blank'),
        
        // Archive & Analytics
        () => window.open('https://web.archive.org/web/*/twitter.com/' + query.replace('@', ''), '_blank'),
        () => window.open('https://tweettunnel.com/reverse.php', '_blank'),
        () => window.open('https://www.allmytweets.net/connect.php', '_blank'),
        () => window.open('https://foller.me/' + query.replace('@', ''), '_blank'),
        
        // Add custom search engines
        ...getCustomEngineSearches('twitter', query)
    ];
    
    searches.forEach((search, index) => {
        setTimeout(search, index * 150);
    });
    
    const customCount = (customEngines.twitter || []).length;
    const totalCount = searches.length;
    showSuccess(`Opening ${totalCount} Twitter/X search engines (${totalCount - customCount} built-in + ${customCount} custom) for: ${query}`);
}

function searchInstagram() {
    const query = document.getElementById('instagram-search').value;
    if (!query) {
        showError('Please enter an Instagram username, hashtag, or search term');
        return;
    }
    
    // Open ALL Instagram search engines with delays to avoid popup blocking
    const searches = [
        // Profile Information
        () => window.open('https://www.instagram.com/' + query.replace('@', ''), '_blank'),
        () => window.open('https://www.instagram.com/' + query.replace('@', '') + '/tagged/', '_blank'),
        () => window.open('https://www.instagram.com/' + query.replace('@', '') + '/reels/', '_blank'),
        () => window.open('https://www.instagram.com/' + query.replace('@', '') + '/guide/', '_blank'),
        
        // Alternative Viewers
        () => window.open('https://picuki.com/profile/' + query.replace('@', ''), '_blank'),
        () => window.open('https://imginn.com/' + query.replace('@', ''), '_blank'),
        () => window.open('https://www.instadp.com/' + query.replace('@', ''), '_blank'),
        () => window.open('https://inflact.com/tools/instagram-profile-viewer/', '_blank'),
        () => window.open('https://storiesig.com/', '_blank'),
        () => window.open('https://www.picjumbo.com/', '_blank'),
        
        // Search Functions
        () => window.open('https://www.instagram.com/explore/search/keyword/?q=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.instagram.com/explore/tags/' + query.replace('#', ''), '_blank'),
        () => window.open('https://www.instagram.com/explore/locations/', '_blank'),
        () => window.open('https://www.instagram.com/explore/', '_blank'),
        
        // Analytics & Tools
        () => window.open('https://hypeauditor.com/instagram/' + query.replace('@', ''), '_blank'),
        () => window.open('https://socialblade.com/instagram/user/' + query.replace('@', ''), '_blank'),
        () => window.open('https://www.ninjalitics.com/instagram-engagement-calculator', '_blank'),
        () => window.open('https://influencermarketinghub.com/instagram-money-calculator/', '_blank'),
        
        // External Search Engines
        () => window.open('https://www.google.com/search?q=site:instagram.com+' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.bing.com/search?q=site:instagram.com+' + encodeURIComponent(query), '_blank'),
        () => window.open('https://yandex.com/search/?text=site:instagram.com+' + encodeURIComponent(query), '_blank'),
        () => window.open('https://duckduckgo.com/?q=site:instagram.com+' + encodeURIComponent(query), '_blank'),
        
        // Archived & Historical
        () => window.open('https://web.archive.org/web/*/instagram.com/' + query.replace('@', ''), '_blank'),
        () => window.open('https://archive.today/newest/https://instagram.com/' + query.replace('@', ''), '_blank'),
        () => window.open('https://bibliogram.art/u/' + query.replace('@', ''), '_blank'),
        
        // Add custom search engines
        ...getCustomEngineSearches('instagram', query)
    ];
    
    searches.forEach((search, index) => {
        setTimeout(search, index * 150);
    });
    
    const customCount = (customEngines.instagram || []).length;
    const totalCount = searches.length;
    showSuccess(`Opening ${totalCount} Instagram search engines (${totalCount - customCount} built-in + ${customCount} custom) for: ${query}`);
}

function searchUsername() {
    const query = document.getElementById('username-search').value;
    if (!query) {
        showError('Please enter a username to search across all platforms');
        return;
    }
    
    // Open ALL username search engines with delays to avoid popup blocking
    const searches = [
        // Username Availability Checkers
        () => window.open('https://namechk.com/', '_blank'),
        () => window.open('https://knowem.com/checkusernames.php?u=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://checkusernames.com/', '_blank'),
        () => window.open('https://whatsmyname.app/', '_blank'),
        () => window.open('https://usersearch.org/users/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://sherlock-project.github.io/', '_blank'),
        
        // Direct Platform Searches
        () => window.open('https://www.facebook.com/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://twitter.com/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.instagram.com/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.linkedin.com/in/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.youtube.com/user/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.tiktok.com/@' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.snapchat.com/add/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.pinterest.com/' + encodeURIComponent(query), '_blank'),
        
        // Professional & Development
        () => window.open('https://github.com/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://gitlab.com/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://bitbucket.org/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://stackoverflow.com/users/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.behance.net/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://dribbble.com/' + encodeURIComponent(query), '_blank'),
        
        // Forums & Communities
        () => window.open('https://www.reddit.com/user/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://discord.com/users/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://telegram.me/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.twitch.tv/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://keybase.io/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://medium.com/@' + encodeURIComponent(query), '_blank'),
        
        // Gaming Platforms
        () => window.open('https://steamcommunity.com/id/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://account.xbox.com/en-us/profile?gamertag=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://my.playstation.com/profile/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.minecraft.net/en-us/profile/lookup/name/' + encodeURIComponent(query), '_blank'),
        
        // Search Engines
        () => window.open('https://www.google.com/search?q="' + encodeURIComponent(query) + '"', '_blank'),
        () => window.open('https://www.bing.com/search?q="' + encodeURIComponent(query) + '"', '_blank'),
        () => window.open('https://yandex.com/search/?text="' + encodeURIComponent(query) + '"', '_blank'),
        () => window.open('https://duckduckgo.com/?q="' + encodeURIComponent(query) + '"', '_blank'),
        
        // Add custom search engines
        ...getCustomEngineSearches('username', query)
    ];
    
    searches.forEach((search, index) => {
        setTimeout(search, index * 150);
    });
    
    const customCount = (customEngines.username || []).length;
    const totalCount = searches.length;
    showSuccess(`Opening ${totalCount} username search engines (${totalCount - customCount} built-in + ${customCount} custom) for: ${query}`);
}

function searchName() {
    const query = document.getElementById('name-search').value;
    if (!query) {
        showError('Please enter a full name (First Last)');
        return;
    }
    
    // Open ALL name search engines with delays to avoid popup blocking
    const searches = [
        // General Search Engines
        () => window.open('https://www.google.com/search?q="' + encodeURIComponent(query) + '"', '_blank'),
        () => window.open('https://www.bing.com/search?q="' + encodeURIComponent(query) + '"', '_blank'),
        () => window.open('https://yandex.com/search/?text="' + encodeURIComponent(query) + '"', '_blank'),
        () => window.open('https://duckduckgo.com/?q="' + encodeURIComponent(query) + '"', '_blank'),
        () => window.open('https://www.startpage.com/sp/search?q="' + encodeURIComponent(query) + '"', '_blank'),
        
        // People Search Engines
        () => window.open('https://www.truepeoplesearch.com/results?name=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.fastpeoplesearch.com/name/' + encodeURIComponent(query.replace(' ', '-')), '_blank'),
        () => window.open('https://www.whitepages.com/name/' + encodeURIComponent(query.replace(' ', '-')), '_blank'),
        () => window.open('https://www.spokeo.com/search?q=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.beenverified.com/', '_blank'),
        () => window.open('https://www.intelius.com/', '_blank'),
        
        // Professional Networks
        () => window.open('https://www.linkedin.com/search/results/people/?keywords=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.xing.com/search/people?keywords=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.zoominfo.com/s/person/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://rocketreach.co/search?keyword=' + encodeURIComponent(query), '_blank'),
        
        // Social Media Search
        () => window.open('https://www.facebook.com/search/people/?q=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://twitter.com/search?q="' + encodeURIComponent(query) + '"&f=user', '_blank'),
        () => window.open('https://www.instagram.com/web/search/topsearch/?query=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.tiktok.com/search/user?q=' + encodeURIComponent(query), '_blank'),
        
        // Academic & Research
        () => window.open('https://scholar.google.com/scholar?q="' + encodeURIComponent(query) + '"', '_blank'),
        () => window.open('https://www.researchgate.net/search/researcher?q=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://orcid.org/orcid-search/search?searchQuery=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.academia.edu/search?q=' + encodeURIComponent(query), '_blank'),
        
        // Public Records
        () => window.open('https://www.familytreenow.com/search/genealogy/results?first=' + encodeURIComponent(query.split(' ')[0]) + '&last=' + encodeURIComponent(query.split(' ')[1] || ''), '_blank'),
        () => window.open('https://www.ancestry.com/search/?name=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.findagrave.com/memorial/search?firstname=' + encodeURIComponent(query.split(' ')[0]) + '&lastname=' + encodeURIComponent(query.split(' ')[1] || ''), '_blank'),
        () => window.open('https://www.mylife.com/pub/search_results.do?fn=' + encodeURIComponent(query.split(' ')[0]) + '&ln=' + encodeURIComponent(query.split(' ')[1] || ''), '_blank')
    ];
    
    searches.forEach((search, index) => {
        setTimeout(search, index * 150);
    });
    
    showSuccess(`Opening ${searches.length} name search engines for: ${query}`);
}

function searchEmail() {
    const query = document.getElementById('email-search').value;
    if (!query) {
        showError('Please enter an email address');
        return;
    }
    
    // Open ALL email search engines with delays to avoid popup blocking
    const searches = [
        // Breach & Security Checks
        () => window.open('https://haveibeenpwned.com/account/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://monitor.firefox.com/', '_blank'),
        () => window.open('https://www.dehashed.com/', '_blank'),
        () => window.open('https://leakcheck.io/', '_blank'),
        () => window.open('https://snusbase.com/', '_blank'),
        () => window.open('https://breachdirectory.org/', '_blank'),
        
        // Verification & Information
        () => window.open('https://emailrep.io/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://hunter.io/email-verifier', '_blank'),
        () => window.open('https://verify-email.org/', '_blank'),
        () => window.open('https://tools.verifyemailaddress.io/', '_blank'),
        () => window.open('https://www.emailvalidator.com/', '_blank'),
        () => window.open('https://www.neverbounce.com/email-verification/', '_blank'),
        
        // Social Media Discovery
        () => window.open('https://www.facebook.com/login/identify/?ctx=recover', '_blank'),
        () => window.open('https://twitter.com/account/begin_password_reset', '_blank'),
        () => window.open('https://www.instagram.com/accounts/password/reset/', '_blank'),
        () => window.open('https://www.linkedin.com/checkpoint/rp/request-password-reset-submit', '_blank'),
        () => window.open('https://github.com/password_reset', '_blank'),
        () => window.open('https://epieos.com/', '_blank'),
        
        // Search Engines
        () => window.open('https://www.google.com/search?q="' + encodeURIComponent(query) + '"', '_blank'),
        () => window.open('https://www.bing.com/search?q="' + encodeURIComponent(query) + '"', '_blank'),
        () => window.open('https://yandex.com/search/?text="' + encodeURIComponent(query) + '"', '_blank'),
        () => window.open('https://duckduckgo.com/?q="' + encodeURIComponent(query) + '"', '_blank'),
        
        // Domain Analysis
        () => {
            const domain = query.split('@')[1];
            if (domain) window.open('https://mxtoolbox.com/domain/' + domain, '_blank');
        },
        () => {
            const domain = query.split('@')[1];
            if (domain) window.open('https://www.whois.com/whois/' + domain, '_blank');
        },
        () => {
            const domain = query.split('@')[1];
            if (domain) window.open('https://www.virustotal.com/gui/domain/' + domain, '_blank');
        },
        () => {
            const domain = query.split('@')[1];
            if (domain) window.open('https://builtwith.com/' + domain, '_blank');
        },
        
        // Profile Discovery
        () => window.open('https://en.gravatar.com/' + btoa(query.toLowerCase().trim()), '_blank'),
        () => window.open('https://www.skype.com/en/search/', '_blank'),
        () => window.open('https://www.google.com/search?q=site:about.me+"' + encodeURIComponent(query) + '"', '_blank'),
        () => window.open('https://www.myspace.com/search/', '_blank')
    ];
    
    searches.forEach((search, index) => {
        setTimeout(search, index * 150);
    });
    
    showSuccess(`Opening ${searches.length} email search engines for: ${query}`);
}

function searchPhone() {
    const query = document.getElementById('phone-search').value;
    if (!query) {
        showError('Please enter a phone number (+1234567890)');
        return;
    }
    
    // Open ALL phone search engines with delays to avoid popup blocking
    const searches = [
        // Caller ID & Identification - Updated with new URLs
        () => window.open('https://sync.me/', '_blank'),
        () => window.open('https://www.truecaller.com/', '_blank'),
        () => window.open('https://www.whoscall.com/', '_blank'),
        () => window.open('https://www.okcaller.com/', '_blank'),
        () => window.open('https://telguarder.com/', '_blank'),
        () => window.open('https://www.spydialer.com/', '_blank'),
        () => window.open('https://whocallme.com/', '_blank'),
        () => window.open('https://www.whoeasy.com/', '_blank'),
        () => window.open('https://www.mrnumber.com/', '_blank'),
        () => window.open('https://www.phonevalidator.com/', '_blank'),
        () => window.open('https://phonebook.cz/', '_blank'),
        () => window.open('https://numverify.com/', '_blank'),
        
        // Reverse Phone Lookup - Updated with new URLs
        () => window.open('https://www.whitepages.com/', '_blank'),
        () => window.open('https://www.thatsthem.com/phone', '_blank'),
        () => window.open('https://www.anywho.com/', '_blank'),
        () => window.open('https://www.fastpeoplesearch.com/', '_blank'),
        () => window.open('https://www.truepeoplesearch.com/results?phoneno=' + encodeURIComponent(query.replace(/\D/g, '')), '_blank'),
        () => window.open('https://www.spokeo.com/reverse-phone-lookup', '_blank'),
        () => window.open('https://www.beenverified.com/phone/', '_blank'),
        () => window.open('https://www.yellowpages.com/reverse-phone/', '_blank'),
        
        // International Lookups
        () => window.open('https://www.numberway.com/', '_blank'),
        () => window.open('https://www.reverseau.com/', '_blank'),
        () => window.open('https://www.canada411.ca/', '_blank'),
        () => window.open('https://www.118712.fr/', '_blank'),
        () => window.open('https://www.dasoertliche.de/', '_blank'),
        () => window.open('https://www.hitta.se/', '_blank'),
        
        // Carrier & Technical
        () => window.open('https://freecarrierlookup.com/', '_blank'),
        () => window.open('https://www.carrierlookup.com/', '_blank'),
        () => window.open('https://www.hlrlookup.com/', '_blank'),
        () => window.open('https://www.twilio.com/lookup', '_blank'),
        () => window.open('https://www.phonenumbermonkey.com/', '_blank'),
        
        // Search Engines
        () => window.open('https://www.google.com/search?q="' + encodeURIComponent(query) + '"', '_blank'),
        () => window.open('https://www.bing.com/search?q="' + encodeURIComponent(query) + '"', '_blank'),
        () => window.open('https://yandex.com/search/?text="' + encodeURIComponent(query) + '"', '_blank'),
        () => window.open('https://duckduckgo.com/?q="' + encodeURIComponent(query) + '"', '_blank'),
        
        // SMS Receiving Services - New section
        () => window.open('https://smsreceivefree.com/', '_blank'),
        () => window.open('https://sms-online.co/', '_blank'),
        () => window.open('https://www.receive-sms-now.com/', '_blank'),
        () => window.open('https://www.receivesmsonline.net/', '_blank'),
        () => window.open('https://receivingsms.com/', '_blank'),
        () => window.open('https://www.receive-a-sms.com/', '_blank'),
        () => window.open('https://www.getsmscode.com/', '_blank'),
        () => window.open('https://temp-number.org/', '_blank'),
        
        // Social Media Discovery
        () => window.open('https://www.facebook.com/login/identify/?ctx=recover', '_blank'),
        () => window.open('https://www.instagram.com/accounts/password/reset/', '_blank'),
        () => window.open('https://telegram.me/' + encodeURIComponent(query.replace(/\D/g, '')), '_blank'),
        () => window.open('https://www.whatsapp.com/', '_blank'),
        () => window.open('https://www.viber.com/', '_blank'),
        () => window.open('https://www.signal.org/', '_blank')
    ];
    
    searches.forEach((search, index) => {
        setTimeout(search, index * 150);
    });
    
    showSuccess(`Opening ${searches.length} phone search engines for: ${query}`);
}

function searchAddress() {
    const query = document.getElementById('address-search').value;
    if (!query) {
        showError('Please enter an address (123 Main St, City, State)');
        return;
    }
    
    // Open ALL address search engines with delays to avoid popup blocking
    const searches = [
        // Maps & Location Services
        () => window.open('https://www.google.com/maps/search/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.bing.com/maps?q=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.openstreetmap.org/search?query=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.mapquest.com/search/results?query=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.waze.com/search?q=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.here.com/search/' + encodeURIComponent(query), '_blank'),
        
        // Property & Public Records
        () => window.open('https://www.whitepages.com/address/' + encodeURIComponent(query.replace(/ /g, '-')), '_blank'),
        () => window.open('https://www.truepeoplesearch.com/results?streetaddress=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.zillow.com/homes/' + encodeURIComponent(query) + '_rb/', '_blank'),
        () => window.open('https://www.realtor.com/realestateandhomes-search/' + encodeURIComponent(query.replace(/ /g, '-')), '_blank'),
        () => window.open('https://www.redfin.com/stingray/do/location-search?location=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.propertyshark.com/', '_blank'),
        
        // Street View & Imagery
        () => window.open('https://www.google.com/maps/place/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.bing.com/maps?q=' + encodeURIComponent(query) + '&form=QBLH&ftp=1&cp=', '_blank'),
        () => window.open('https://www.mapillary.com/search?query=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://kartaview.org/search?query=' + encodeURIComponent(query), '_blank'),
        
        // Business & Directory
        () => window.open('https://www.yellowpages.com/search?search_terms=&geo_location_terms=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.yelp.com/search?find_loc=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://foursquare.com/explore?near=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.manta.com/search?search=' + encodeURIComponent(query), '_blank'),
        
        // Search Engines
        () => window.open('https://www.google.com/search?q="' + encodeURIComponent(query) + '"', '_blank'),
        () => window.open('https://www.bing.com/search?q="' + encodeURIComponent(query) + '"', '_blank'),
        () => window.open('https://yandex.com/search/?text="' + encodeURIComponent(query) + '"', '_blank'),
        () => window.open('https://duckduckgo.com/?q="' + encodeURIComponent(query) + '"', '_blank')
    ];
    
    searches.forEach((search, index) => {
        setTimeout(search, index * 150);
    });
    
    showSuccess(`Opening ${searches.length} address search engines for: ${query}`);
}

function searchDomain() {
    const query = document.getElementById('domain-search').value;
    if (!query) {
        showError('Please enter a domain (e.g., example.com)');
        return;
    }
    
    // Open ALL domain search engines with delays to avoid popup blocking
    const searches = [
        // WHOIS & Registration
        () => window.open('https://www.whois.com/whois/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://whois.domaintools.com/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.whoisology.com/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.reversewhois.io/?searchterm=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://viewdns.info/whois/?domain=' + encodeURIComponent(query), '_blank'),
        
        // DNS Analysis
        () => window.open('https://dnsdumpster.com/', '_blank'),
        () => window.open('https://viewdns.info/dnsrecord/?domain=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://mxtoolbox.com/domain/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.dnslytics.com/domain/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://securitytrails.com/domain/' + encodeURIComponent(query), '_blank'),
        
        // Security & Threat Intelligence - Original + New
        () => window.open('https://osint-tool.com/', '_blank'),
        () => window.open('https://www.virustotal.com/gui/home/search', '_blank'),
        () => window.open('https://urlscan.io/', '_blank'),
        () => window.open('https://www.toolsvoid.com/url-dump/', '_blank'),
        () => window.open('https://web-check.xyz/', '_blank'),
        () => window.open('https://www.abuseipdb.com/', '_blank'),
        () => window.open('https://www.ipqualityscore.com/', '_blank'),
        () => window.open('https://www.talosintelligence.com/', '_blank'),
        () => window.open('https://ipinfo.io/', '_blank'),
        () => window.open('https://checkphish.ai/', '_blank'),
        () => window.open('https://centralops.net/co/', '_blank'),
        () => window.open('https://exchange.xforce.ibmcloud.com/', '_blank'),
        () => window.open('https://metadefender.opswat.com/', '_blank'),
        () => window.open('https://www.threatminer.org/', '_blank'),
        () => window.open('https://www.criminalip.io/', '_blank'),
        () => window.open('http://cybercrime-tracker.net/', '_blank'),
        
        // Phishing & Malicious URL Detection
        () => window.open('https://phishtank.org/', '_blank'),
        () => window.open('https://openphish.com/index.html', '_blank'),
        () => window.open('https://www.ransomware.live/#/', '_blank'),
        () => window.open('https://transparencyreport.google.com/safe-browsing/search?hl=en', '_blank'),
        () => window.open('https://www.urlvoid.com/', '_blank'),
        () => window.open('https://www.scanurl.me/?lang=en', '_blank'),
        () => window.open('https://urlquery.net/', '_blank'),
        () => window.open('https://zulu.zscaler.com/', '_blank'),
        () => window.open('http://www.blocklist.de/en/search.html', '_blank'),
        () => window.open('https://isitphishing.org/', '_blank'),
        () => window.open('https://www.url-analyzer.net/', '_blank'),
        
        // Security Analysis Tools
        () => window.open('https://s0cm0nkey.github.io/EasyThreat.html', '_blank'),
        () => window.open('https://www.getsafeonline.org/checkawebsite/', '_blank'),
        () => window.open('https://www.scamalert.sg/', '_blank'),
        () => window.open('https://www.scamadviser.com/', '_blank'),
        () => window.open('https://otx.alienvault.com/', '_blank'),
        () => window.open('https://tria.ge/', '_blank'),
        () => window.open('https://threatstop.com/checkip', '_blank'),
        () => window.open('https://sitecheck.sucuri.net/', '_blank'),
        
        // Network & Infrastructure Analysis
        () => window.open('https://mxtoolbox.com/SuperTool.aspx', '_blank'),
        () => window.open('https://securitytrails.com/#search', '_blank'),
        () => window.open('https://www.brightcloud.com/tools/url-ip-lookup.php', '_blank'),
        () => window.open('https://viz.greynoise.io/', '_blank'),
        () => window.open('https://shadowcrypt.net/', '_blank'),
        () => window.open('https://threatbook.io/', '_blank'),
        
        // Custom & Specialized Platforms
        () => window.open('http://10.0.0.162/admin/queryads.php', '_blank'),
        () => window.open('http://20.123.9.203/dashboard', '_blank'),
        () => window.open('https://tenroot-misp.northeurope.cloudapp.azure.com/', '_blank'),
        
        // Website Analysis - Original
        () => window.open('https://builtwith.com/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.netcraft.com/tools/', '_blank'),
        () => window.open('https://www.wappalyzer.com/lookup/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://websiteoutlook.com/www.' + encodeURIComponent(query), '_blank'),
        () => window.open('https://archive.org/web/web.php?q=' + encodeURIComponent(query), '_blank'),
        
        // Infrastructure Discovery - Original
        () => window.open('https://www.shodan.io/search?query=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://search.censys.io/search?resource=hosts&q=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.zoomeye.org/searchResult?q=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://fofa.so/result?q=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.binaryedge.io/', '_blank')
    ];
    
    searches.forEach((search, index) => {
        setTimeout(search, index * 150);
    });
    
    showSuccess(`Opening ${searches.length} domain analysis engines for: ${query}`);
}

function searchIP() {
    const query = document.getElementById('ip-search').value;
    if (!query) {
        showError('Please enter an IP address (e.g., 8.8.8.8)');
        return;
    }
    
    // Open ALL IP search engines with delays to avoid popup blocking
    const searches = [
        // Basic IP Information
        () => window.open('https://ipinfo.io/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.iplocation.net/ip-lookup/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.whatismyipaddress.com/ip/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://db-ip.com/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.maxmind.com/en/geoip-demo', '_blank'),
        
        // Security & Reputation
        () => window.open('https://www.virustotal.com/gui/ip-address/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.abuseipdb.com/check/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.talosintelligence.com/reputation_center/lookup?search=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.ibm.com/security/xforce/', '_blank'),
        () => window.open('https://otx.alienvault.com/indicator/ip/' + encodeURIComponent(query), '_blank'),
        
        // Port Scanning & Services
        () => window.open('https://www.shodan.io/host/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://search.censys.io/hosts/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.zoomeye.org/searchResult?q=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://fofa.so/result?q=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.binaryedge.io/', '_blank'),
        
        // Network & ASN Information
        () => window.open('https://bgp.he.net/ip/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.robtex.com/ip-lookup/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://viewdns.info/iphistory/?domain=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.ripe.net/manage-ips-and-asns/db/support/querying-the-ripe-database', '_blank'),
        () => window.open('https://whois.arin.net/rest/ip/' + encodeURIComponent(query), '_blank'),
        
        // Reverse DNS & Hostnames
        () => window.open('https://mxtoolbox.com/ReverseLookup.aspx?ip=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://viewdns.info/reverseip/?host=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.yougetsignal.com/tools/web-sites-on-web-server/', '_blank'),
        () => window.open('https://hackertarget.com/reverse-ip-lookup/', '_blank')
    ];
    
    searches.forEach((search, index) => {
        setTimeout(search, index * 150);
    });
    
    showSuccess(`Opening ${searches.length} IP analysis engines for: ${query}`);
}

function searchPastes() {
    const query = document.getElementById('paste-search').value;
    if (!query) {
        showError('Please enter keywords, email, username, or domain');
        return;
    }
    
    // Open ALL paste search engines with delays to avoid popup blocking
    const searches = [
        // Major Paste Sites
        () => window.open('https://pastebin.com/search?q=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.google.com/search?q=site:pastebin.com+' + encodeURIComponent(query), '_blank'),
        () => window.open('https://gist.github.com/search?q=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.google.com/search?q=site:gist.github.com+' + encodeURIComponent(query), '_blank'),
        () => window.open('https://paste.ubuntu.com/', '_blank'),
        () => window.open('https://hastebin.com/', '_blank'),
        
        // Alternative Paste Sites
        () => window.open('https://www.google.com/search?q=site:ghostbin.com+' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.google.com/search?q=site:justpaste.it+' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.google.com/search?q=site:dpaste.com+' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.google.com/search?q=site:ideone.com+' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.google.com/search?q=site:codepad.org+' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.google.com/search?q=site:slexy.org+' + encodeURIComponent(query), '_blank'),
        
        // Code Sharing Platforms
        () => window.open('https://www.google.com/search?q=site:codepen.io+' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.google.com/search?q=site:jsfiddle.net+' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.google.com/search?q=site:repl.it+' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.google.com/search?q=site:trinket.io+' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.google.com/search?q=site:jsbin.com+' + encodeURIComponent(query), '_blank'),
        
        // Search Engines
        () => window.open('https://www.google.com/search?q="' + encodeURIComponent(query) + '" (inurl:pastebin OR inurl:gist OR inurl:paste)', '_blank'),
        () => window.open('https://www.bing.com/search?q="' + encodeURIComponent(query) + '" (site:pastebin.com OR site:gist.github.com)', '_blank'),
        () => window.open('https://yandex.com/search/?text="' + encodeURIComponent(query) + '"', '_blank'),
        () => window.open('https://duckduckgo.com/?q="' + encodeURIComponent(query) + '" site:pastebin.com', '_blank'),
        
        // Specialized Tools
        () => window.open('https://psbdmp.ws/', '_blank'),
        () => window.open('https://pastehunter.com/', '_blank'),
        () => window.open('https://www.dehashed.com/', '_blank'),
        () => window.open('https://intelx.io/', '_blank')
    ];
    
    searches.forEach((search, index) => {
        setTimeout(search, index * 150);
    });
    
    showSuccess(`Opening ${searches.length} paste site search engines for: ${query}`);
}

function searchPhishing() {
    const query = document.getElementById('phishing-search').value;
    if (!query) {
        showError('Please enter email header, URL, IP, or suspicious content');
        return;
    }
    
    // Open ALL phishing analysis tools with delays to avoid popup blocking
    const searches = [
        () => window.open('https://mha.azurewebsites.net/', '_blank'),
        () => window.open('https://mailheader.org/', '_blank'),
        () => window.open('https://www.iplocation.net/trace-email', '_blank'),
        () => window.open('https://www.whatismyipaddress.com/email-header-analyzer', '_blank'),
        () => window.open('https://emailrep.io/', '_blank'),
        () => window.open('https://emailverification.whoisxmlapi.com/', '_blank'),
        () => window.open('https://trustedsource.org/', '_blank'),
        () => window.open('https://urlscan.io/', '_blank'),
        () => window.open('https://www.virustotal.com/', '_blank'),
        () => window.open('https://www.urlvoid.com/', '_blank'),
        () => window.open('https://sitecheck.sucuri.net/', '_blank'),
        () => window.open('https://checkphish.ai/', '_blank'),
        () => window.open('https://phishtank.org/', '_blank'),
        () => window.open('https://www.phishtool.com/', '_blank'),
        () => window.open('https://any.run/', '_blank'),
        () => window.open('https://www.hybrid-analysis.com/', '_blank'),
        () => window.open('https://www.joesandbox.com/', '_blank'),
        () => window.open('https://talosintelligence.com/', '_blank'),
        () => window.open('https://www.abuseipdb.com/', '_blank'),
        () => window.open('https://www.spamhaus.org/', '_blank'),
        () => window.open('https://www.brightcloud.com/tools/url-ip-lookup.php', '_blank'),
        () => window.open('https://safeweb.norton.com/', '_blank'),
        () => window.open('https://fortiguard.com/webfilter', '_blank'),
        () => window.open('https://www.mxtoolbox.com/', '_blank'),
        () => window.open('https://multirbl.valli.org/', '_blank'),
        () => window.open('https://transparencyreport.google.com/safe-browsing', '_blank'),
        () => window.open('https://whois.domaintools.com/', '_blank'),
        () => window.open('https://centralops.net/', '_blank'),
        () => window.open('https://board.flexibleir.com/b/vDy7w4wNwJTxUi53i/1', '_blank'),
        () => window.open('https://resources.infosecinstitute.com/topic/the-phishing-response-playbook/', '_blank'),
        () => window.open('https://s0cm0nkey.github.io/EasyThreatFile.html', '_blank'),
        () => window.open('https://www.echotrail.io/insights', '_blank'),
        () => window.open('https://www.virustotal.com/gui/home/upload', '_blank'),
        () => window.open('https://polyswarm.network/', '_blank'),
        () => window.open('https://sandbox.anlyz.io/dashboard', '_blank'),
        () => window.open('https://virusscan.jotti.org/en-US/search/hash#', '_blank'),
        () => window.open('https://bazaar.abuse.ch/browse/', '_blank'),
        () => window.open('https://yaraify.abuse.ch/scan/', '_blank'),
        () => window.open('https://www.malwares.com/', '_blank'),
        () => window.open('https://threatfox.abuse.ch/browse/', '_blank'),
        () => window.open('https://valkyrie.comodo.com/', '_blank'),
        () => window.open('https://s0cm0nkey.github.io/EasyThreat.html', '_blank'),
        () => window.open('https://s0cm0nkey.github.io/EasyThreatFile.html', '_blank'),
        () => window.open('https://sitecheck.sucuri.net/', '_blank')
    ];
    
    searches.forEach((search, index) => {
        setTimeout(search, index * 150);
    });
    
    showSuccess(`Opening ${searches.length} phishing analysis tools for: ${query}`);
}

function searchThreatHunting() {
    const query = document.getElementById('threat-hunting-search').value;
    if (!query) {
        showError('Please enter IOC, hash, IP, domain, or threat indicator');
        return;
    }
    
    // Open ALL threat hunting platforms with delays to avoid popup blocking
    const searches = [
        () => window.open('https://www.threatminer.org/', '_blank'),
        () => window.open('https://www.virustotal.com/', '_blank'),
        () => window.open('https://otx.alienvault.com/preview', '_blank'),
        () => window.open('https://www.ransomlook.io/', '_blank'),
        () => window.open('https://search.misp-community.org/', '_blank'),
        () => window.open('https://docs.google.com/spreadsheets/d/1H9_xaxQHpWaa4O_Son4Gx0YOIzlcBWMsdvePFX68EKU/edit?gid=1864660085#gid=1864660085', '_blank'),
        () => window.open('https://cse.google.com/cse?cx=003248445720253387346:turlh5vi4xc', '_blank'),
        () => window.open('https://ransomwatch.telemetry.ltd/#/', '_blank'),
        () => window.open('https://ransomware.live/map/IL', '_blank'),
        () => window.open('https://falcon.crowdstrike.com/intelligence-v2/threat-landscape', '_blank'),
        () => window.open('https://opentip.kaspersky.com/', '_blank'),
        () => window.open('https://platform.stealthmole.com/cases/31a2db79-2106-11f0-a031-3cecefdf4a0c', '_blank')
    ];
    
    searches.forEach((search, index) => {
        setTimeout(search, index * 150);
    });
    
    showSuccess(`Opening ${searches.length} threat hunting platforms for: ${query}`);
}

function searchHashes() {
    const query = document.getElementById('hashes-search').value;
    if (!query) {
        showError('Please enter hash (MD5, SHA1, SHA256, NTLM, etc.)');
        return;
    }
    
    // Open ALL hash analysis tools with delays to avoid popup blocking
    const searches = [
        () => window.open('https://hashes.com/en/decrypt/hash', '_blank'),
        () => window.open('https://crackstation.net/', '_blank'),
        () => window.open('https://gchq.github.io/CyberChef/', '_blank')
    ];
    
    searches.forEach((search, index) => {
        setTimeout(search, index * 150);
    });
    
    showSuccess(`Opening ${searches.length} hash analysis tools for: ${query}`);
}

function searchSandbox() {
    const query = document.getElementById('sandbox-search').value;
    if (!query) {
        showError('Please enter file, URL, hash, or malware sample');
        return;
    }
    
    // Open ALL sandbox analysis platforms with delays to avoid popup blocking
    const searches = [
        () => window.open('https://app.any.run/', '_blank'),
        () => window.open('https://joesandbox.com/', '_blank'),
        () => window.open('https://www.hybrid-analysis.com/', '_blank'),
        () => window.open('https://www.intezer.com/analyze/', '_blank'),
        () => window.open('https://sandbox.anlyz.io/dashboard', '_blank'),
        () => window.open('https://tria.ge/', '_blank'),
        () => window.open('https://valkyrie.comodo.com/', '_blank')
    ];
    
    searches.forEach((search, index) => {
        setTimeout(search, index * 150);
    });
    
    showSuccess(`Opening ${searches.length} sandbox analysis platforms for: ${query}`);
}

function searchOSINTFrameworks() {
    const query = document.getElementById('osint-frameworks-search').value;
    
    // Open ALL OSINT frameworks - these don't require specific queries, they're resource collections
    const searches = [
        // Visual & Interactive Frameworks
        () => window.open('https://whimsical.com/osint-NxduuyaZtgi29RLwyPGMnH', '_blank'),
        () => window.open('https://osintframework.com/', '_blank'),
        () => window.open('https://one-plus.github.io/access.html', '_blank'),
        () => window.open('https://map.malfrats.industries/', '_blank'),
        () => window.open('https://metaosint.github.io/', '_blank'),
        () => window.open('https://osint.link/', '_blank'),
        () => window.open('https://cylect.io/', '_blank'),
        
        // IntelTechniques Resources
        () => window.open('https://inteltechniques.com/osintnet/tools/', '_blank'),
        () => window.open('https://inteltechniques.com/tools/index.html', '_blank'),
        
        // Comprehensive Tool Collections
        () => window.open('https://www.aware-online.com/en/osint-tools/', '_blank'),
        () => window.open('https://osint-tool.com/', '_blank'),
        () => window.open('https://bellingcat.gitbook.io/toolkit', '_blank'),
        () => window.open('https://www.osinttechniques.com/osint-tools.html', '_blank'),
        () => window.open('https://lambda.black/osint.html', '_blank'),
        () => window.open('https://geohints.com/', '_blank'),
        () => window.open('https://osinttools.io/free/', '_blank'),
        () => window.open('https://synapsint.com/', '_blank'),
        () => window.open('https://osint.rocks/', '_blank'),
        
        // GitHub Collections
        () => window.open('https://github.com/IVMachiavelli/OSINT_Team_Links', '_blank'),
        () => window.open('https://github.com/cipher387/osint_stuff_tool_collection', '_blank'),
        () => window.open('https://github.com/sinwindie/OSINT', '_blank'),
        () => window.open('https://github.com/Ph055a/OSINT_Collection/blob/master/README.md', '_blank'),
        () => window.open('https://github.com/edoardottt/awesome-hacker-search-engines', '_blank'),
        () => window.open('https://github.com/Nguyen-Trung-Kien/Security-Search-Engines/blob/1bda895d343e3c8cab27252b3b7f7f3c90257671/README.md', '_blank'),
        () => window.open('https://github.com/yogsec/One-Liner-OSINT', '_blank'),
        
        // Specialized Resources
        () => window.open('https://cheatsheet.haax.fr/open-source-intelligence-osint/?s=09', '_blank'),
        () => window.open('https://cheatsheet.haax.fr/open-source-intelligence-osint/tools-and-methodology/methodology/', '_blank'),
        () => window.open('https://www.jaiminton.com/cheatsheet/DFIR/#', '_blank'),
        () => window.open('https://github.com/bluecapesecurity/PWF/blob/main/Resources/PracticalWindowsForensics-cheat-sheet.pdf', '_blank'),
        () => window.open('https://www.hushint.com/osint/index.php', '_blank'),
        () => window.open('https://www.advisor-bm.com/osint-tools', '_blank'),
        () => window.open('https://www.andyblackassociates.co.uk/resources-andy-black-associates/osint-toolkit/', '_blank'),
        () => window.open('https://www.osintcombine.com/tools', '_blank'),
        () => window.open('https://www.mariosantella.com/the-osint-rack/', '_blank'),
        () => window.open('https://cignalosint.lovable.app/', '_blank'),
        
        // Google Sheets Collections
        () => window.open('https://docs.google.com/spreadsheets/d/18rtqh8EG2q1xBo2cLNyhIDuK9jrPGwYr9DI2UncoqJQ/edit#gid=930747607', '_blank'),
        () => window.open('https://docs.google.com/spreadsheets/d/1JxBbMt4JvGr--G0Pkl3jP9VDTBunR2uD3_faZXDvhxc/edit#gid=1978517898', '_blank'),
        () => window.open('https://docs.google.com/spreadsheets/d/1klugQqw6POlBtuzon8S0b18-gpsDwX-5OYRrB7TyNEw/edit#gid=0', '_blank'),
        () => window.open('https://docs.google.com/spreadsheets/d/1vf91U__HvlNuBkY8T12CLu34AYgEbcbk/edit#gid=183866541', '_blank')
    ];
    
    searches.forEach((search, index) => {
        setTimeout(search, index * 150);
    });
    
    const queryText = query ? ` (frameworks available for search term: ${query})` : '';
    showSuccess(`Opening ${searches.length} OSINT framework resources${queryText}`);
}

function searchPhotos() {
    const query = document.getElementById('photos-search').value;
    
    // Open ALL photo analysis tools - most don't require specific queries, they're analysis platforms
    const searches = [
        // Reverse Image Search
        () => window.open('https://www.google.com/imghp', '_blank'),
        () => window.open('https://yandex.com/images/', '_blank'),
        () => window.open('https://tineye.com/', '_blank'),
        () => window.open('https://images.bing.com/', '_blank'),
        () => window.open('https://www.reverse.photos/', '_blank'),
        () => window.open('https://imgops.com/', '_blank'),
        
        // Image Analysis & EXIF
        () => window.open('https://www.exif.tools/', '_blank'),
        () => window.open('https://fotoforensics.com/', '_blank'),
        () => window.open('https://exifinfo.org/', '_blank'),
        () => window.open('https://www.get-metadata.com/', '_blank'),
        () => window.open('https://www.metadata2go.com/', '_blank'),
        () => window.open('https://exif-viewer.com/', '_blank'),
        () => window.open('https://www.inforapid.com/', '_blank'),
        
        // Image Enhancement & Editing
        () => window.open('https://www.remove.bg/', '_blank'),
        () => window.open('https://www15.lunapic.com/editor/', '_blank'),
        () => window.open('https://www.photopea.com/', '_blank'),
        () => window.open('https://www.picwish.com/', '_blank'),
        () => window.open('https://imglarger.com/', '_blank'),
        () => window.open('https://www.imageupscaler.com/', '_blank'),
        () => window.open('https://www.photofeel.com/', '_blank'),
        () => window.open('https://www.letsenhance.io/', '_blank'),
        
        // Camera & Device Detection
        () => window.open('https://www.camerafound.com/', '_blank'),
        () => window.open('https://www.stolencamerafinder.com/', '_blank'),
        
        // Geolocation & Mapping Tools
        () => window.open('https://webapp.navixy.com/', '_blank'),
        () => window.open('https://github.com/cipher387/geo_osint', '_blank'),
        () => window.open('https://streetcomplete.app/', '_blank'),
        () => window.open('https://mapillary.com/', '_blank'),
        () => window.open('https://kartaview.org/', '_blank'),
        () => window.open('https://www.pic2map.com/', '_blank'),
        () => window.open('https://www.geotag.online/', '_blank'),
        () => window.open('https://locatemyname.com/', '_blank'),
        () => window.open('https://www.instantstreetview.com/', '_blank'),
        
        // Advanced Analysis & OSINT Tools
        () => window.open('https://github.com/smicallef/spiderfoot', '_blank'),
        () => window.open('https://github.com/dxa4481/truffleHog', '_blank'),
        
        // Image Sharing Platforms
        () => window.open('https://www.imgur.com/', '_blank')
    ];
    
    searches.forEach((search, index) => {
        setTimeout(search, index * 150);
    });
    
    const queryText = query ? ` (tools available for analysis of: ${query})` : '';
    showSuccess(`Opening ${searches.length} photo analysis tools${queryText}`);
}

function searchImages() {
    const query = document.getElementById('image-search').value;
    if (!query) {
        showError('Please enter image URL, keywords, or description');
        return;
    }
    
    // Open ALL image search engines with delays to avoid popup blocking
    const searches = [
        // Reverse Image Search (if URL provided)
        ...(query.startsWith('http') ? [
            () => window.open('https://images.google.com/searchbyimage?image_url=' + encodeURIComponent(query), '_blank'),
            () => window.open('https://tineye.com/search?url=' + encodeURIComponent(query), '_blank'),
            () => window.open('https://yandex.com/images/search?rpt=imageview&url=' + encodeURIComponent(query), '_blank'),
            () => window.open('https://www.bing.com/images/searchbyimage?cbir=sbi&imgurl=' + encodeURIComponent(query), '_blank'),
            () => window.open('https://www.labnol.org/reverse/', '_blank'),
            () => window.open('https://www.imageidentify.com/', '_blank')
        ] : []),
        
        // Image Search Engines
        () => window.open('https://www.google.com/search?tbm=isch&q=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.bing.com/images/search?q=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://yandex.com/images/search?text=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://duckduckgo.com/?q=' + encodeURIComponent(query) + '&iax=images&ia=images', '_blank'),
        () => window.open('https://www.baidu.com/s?wd=' + encodeURIComponent(query) + '&tn=baiduimage', '_blank'),
        
        // Social Media Image Search
        () => window.open('https://www.google.com/search?q=site:instagram.com+' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.google.com/search?q=site:twitter.com+' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.google.com/search?q=site:facebook.com+' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.google.com/search?q=site:pinterest.com+' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.google.com/search?q=site:flickr.com+' + encodeURIComponent(query), '_blank'),
        
        // Stock Photo & Professional
        () => window.open('https://www.shutterstock.com/search/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.gettyimages.com/search/2/image?phrase=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://unsplash.com/s/photos/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://pixabay.com/images/search/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.pexels.com/search/' + encodeURIComponent(query), '_blank'),
        
        // Image Analysis Tools (for URLs)
        ...(query.startsWith('http') ? [
            () => window.open('https://fotoforensics.com/', '_blank'),
            () => window.open('https://www.imageforensic.org/', '_blank'),
            () => window.open('https://exifdata.com/', '_blank'),
            () => window.open('https://www.metadata2go.com/', '_blank'),
            () => window.open('https://imgops.com/', '_blank')
        ] : [])
    ];
    
    searches.forEach((search, index) => {
        setTimeout(search, index * 150);
    });
    
    const searchType = query.startsWith('http') ? 'reverse image search and analysis' : 'image search';
    showSuccess(`Opening ${searches.length} ${searchType} engines for: ${query}`);
}

function reverseImageSearch() {
    const fileInput = document.getElementById('image-upload');
    if (fileInput.files && fileInput.files[0]) {
        showError('Please use image URL for reverse search. File upload requires backend implementation.');
    } else {
        showError('Please select an image or enter an image URL');
    }
}

function searchVideos() {
    const query = document.getElementById('video-search').value;
    if (!query) {
        showError('Please enter keywords, video URL, or description');
        return;
    }
    
    // Open ALL video search engines with delays to avoid popup blocking
    const searches = [
        // Major Video Platforms
        () => window.open('https://www.youtube.com/results?search_query=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://vimeo.com/search?q=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.dailymotion.com/search/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.twitch.tv/search?term=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.tiktok.com/search/video?q=' + encodeURIComponent(query), '_blank'),
        
        // Search Engines Video
        () => window.open('https://www.google.com/search?tbm=vid&q=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.bing.com/videos/search?q=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://yandex.com/video/search?text=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://duckduckgo.com/?q=' + encodeURIComponent(query) + '&iax=videos&ia=videos', '_blank'),
        
        // Social Media Video
        () => window.open('https://www.facebook.com/search/videos/?q=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://twitter.com/search?q=' + encodeURIComponent(query) + '&f=video', '_blank'),
        () => window.open('https://www.instagram.com/explore/tags/' + encodeURIComponent(query.replace('#', '')), '_blank'),
        () => window.open('https://www.linkedin.com/search/results/content/?keywords=' + encodeURIComponent(query), '_blank'),
        
        // Alternative & Regional
        () => window.open('https://www.bitchute.com/search/?query=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://rumble.com/search/video?q=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.brighteon.com/search?query=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.veoh.com/find/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.metacafe.com/topics/' + encodeURIComponent(query), '_blank'),
        
        // News & Educational
        () => window.open('https://archive.org/search.php?query=' + encodeURIComponent(query) + '&and[]=mediatype%3A%22movies%22', '_blank'),
        () => window.open('https://www.c-span.org/search/?searchtype=Videos&query=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.ted.com/search?q=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.khanacademy.org/search?page_search_query=' + encodeURIComponent(query), '_blank')
    ];
    
    searches.forEach((search, index) => {
        setTimeout(search, index * 150);
    });
    
    showSuccess(`Opening ${searches.length} video search engines for: ${query}`);
}

// Search All functions for each tab
function searchAllSocial() {
    const masterValue = document.getElementById('social-master').value;
    if (!masterValue) {
        showError('Please enter a search term in the master search field');
        return;
    }
    
    // Populate all fields
    document.getElementById('facebook-search').value = masterValue;
    document.getElementById('twitter-search').value = masterValue;
    document.getElementById('instagram-search').value = masterValue;
    
    // Search all platforms with a delay
    setTimeout(() => searchFacebook(), 100);
    setTimeout(() => searchTwitter(), 300);
    setTimeout(() => searchInstagram(), 500);
}

function searchAllPerson() {
    const masterValue = document.getElementById('person-master').value;
    if (!masterValue) {
        showError('Please enter a search term in the master search field');
        return;
    }
    
    document.getElementById('username-search').value = masterValue;
    document.getElementById('name-search').value = masterValue;
    
    setTimeout(() => searchUsername(), 100);
    setTimeout(() => searchName(), 300);
}

function searchAllContact() {
    const masterValue = document.getElementById('contact-master').value;
    if (!masterValue) {
        showError('Please enter contact information in the master search field');
        return;
    }
    
    // Try to determine the type of contact info
    if (masterValue.includes('@')) {
        document.getElementById('email-search').value = masterValue;
        setTimeout(() => searchEmail(), 100);
    } else if (masterValue.match(/^[\d\s\-\+\(\)]+$/)) {
        document.getElementById('phone-search').value = masterValue;
        setTimeout(() => searchPhone(), 100);
    } else {
        // Assume it's an address or populate all
        document.getElementById('email-search').value = masterValue;
        document.getElementById('phone-search').value = masterValue;
        document.getElementById('address-search').value = masterValue;
        setTimeout(() => searchAddress(), 100);
    }
}

function searchAllMedia() {
    const masterValue = document.getElementById('media-master').value;
    if (!masterValue) {
        showError('Please enter a search term in the master search field');
        return;
    }
    
    document.getElementById('image-search').value = masterValue;
    document.getElementById('video-search').value = masterValue;
    
    setTimeout(() => searchImages(), 100);
    setTimeout(() => searchVideos(), 300);
}

function searchAllTechnical() {
    const masterValue = document.getElementById('technical-master').value;
    if (!masterValue) {
        showError('Please enter a domain or IP in the master search field');
        return;
    }
    
    // Try to determine if it's an IP or domain
    const ipPattern = /^(\d{1,3}\.){3}\d{1,3}$/;
    if (ipPattern.test(masterValue)) {
        document.getElementById('ip-search').value = masterValue;
        setTimeout(() => searchIP(), 100);
    } else {
        document.getElementById('domain-search').value = masterValue;
        setTimeout(() => searchDomain(), 100);
    }
}

function searchAllPastes() {
    const masterValue = document.getElementById('pastes-master').value;
    if (!masterValue) {
        showError('Please enter a search term in the master search field');
        return;
    }
    
    document.getElementById('paste-search').value = masterValue;
    setTimeout(() => searchPastes(), 100);
}

function searchAllPhishing() {
    const masterValue = document.getElementById('phishing-master').value;
    if (!masterValue) {
        showError('Please enter email header, URL, or suspicious content in the master search field');
        return;
    }
    
    document.getElementById('phishing-search').value = masterValue;
    setTimeout(() => searchPhishing(), 100);
}

function searchAllThreatHunting() {
    const masterValue = document.getElementById('threat-hunting-master').value;
    if (!masterValue) {
        showError('Please enter IOC, hash, IP, domain, or threat indicator in the master search field');
        return;
    }
    
    document.getElementById('threat-hunting-search').value = masterValue;
    setTimeout(() => searchThreatHunting(), 100);
}

function searchAllHashes() {
    const masterValue = document.getElementById('hashes-master').value;
    if (!masterValue) {
        showError('Please enter hash in the master search field');
        return;
    }
    
    document.getElementById('hashes-search').value = masterValue;
    setTimeout(() => searchHashes(), 100);
}

function searchAllSandbox() {
    const masterValue = document.getElementById('sandbox-master').value;
    if (!masterValue) {
        showError('Please enter file, URL, hash, or malware sample in the master search field');
        return;
    }
    
    document.getElementById('sandbox-search').value = masterValue;
    setTimeout(() => searchSandbox(), 100);
}

function searchAllOSINTFrameworks() {
    const masterValue = document.getElementById('osint-frameworks-master').value;
    
    // Populate the search field if there's a value, otherwise just open all frameworks
    if (masterValue) {
        document.getElementById('osint-frameworks-search').value = masterValue;
    }
    setTimeout(() => searchOSINTFrameworks(), 100);
}

function searchAllPhotos() {
    const masterValue = document.getElementById('photos-master').value;
    
    // Populate the search field if there's a value, otherwise just open all photo tools
    if (masterValue) {
        document.getElementById('photos-search').value = masterValue;
    }
    setTimeout(() => searchPhotos(), 100);
}

// Faces search function
function searchFaces() {
    const query = document.getElementById('faces-search').value;
    
    // Open ALL face recognition and analysis tools
    const searches = [
        // Face Recognition Search
        () => window.open('https://pimeyes.com/', '_blank'),
        () => window.open('https://findclone.ru/', '_blank'),
        () => window.open('https://facecheck.id/', '_blank'),
        () => window.open('https://search4faces.com/', '_blank'),
        
        // Face Analysis & Detection
        () => window.open('https://www.faceplusplus.com/', '_blank'),
        () => window.open('https://betaface.com/demo.html', '_blank'),
        () => window.open('https://www.pictriev.com/', '_blank'),
        () => window.open('https://www.facesoft.io/', '_blank'),
        
        // Face Comparison & Matching
        () => window.open('https://www.twinsornot.net/', '_blank'),
        
        // AI Tools & Development
        () => window.open('https://github.com/ageitgey/face_recognition', '_blank'),
        () => window.open('https://github.com/topics/face-detection', '_blank'),
        
        // Face Generation & Manipulation
        () => window.open('https://www.hotpot.ai/face-swaps', '_blank'),
        () => window.open('https://generated.photos/', '_blank'),
        () => window.open('https://thispersondoesnotexist.com/', '_blank'),
        () => window.open('https://facefusion.co/', '_blank'),
        
        // Deepfake Detection
        () => window.open('https://www.deepware.ai/', '_blank'),
        () => window.open('https://www.fakeface.ai/', '_blank'),
        
        // Include custom engines
        ...getCustomEngineSearches('faces', query)
    ];

    // Execute searches with staggered timing to prevent popup blocking
    searches.forEach((search, index) => {
        setTimeout(search, index * 150);
    });
}

function searchAllFaces() {
    const masterValue = document.getElementById('faces-master').value;
    
    // Populate the search field if there's a value, otherwise just open all face tools
    if (masterValue) {
        document.getElementById('faces-search').value = masterValue;
    }
    setTimeout(() => searchFaces(), 100);
}

// Geolocation search function
function searchGeolocation() {
    const query = document.getElementById('geolocation-search').value;
    
    // Open ALL geolocation and image location analysis tools
    const searches = [
        // AI-Powered Geolocation Tools
        () => window.open('https://agent.earthkit.app/', '_blank'),
        () => window.open('https://geospy.ai/', '_blank'),
        () => window.open('https://picarta.ai/', '_blank'),
        () => window.open('https://labs.tib.eu/geoestimation/', '_blank'),
        
        // Include custom engines
        ...getCustomEngineSearches('geolocation', query)
    ];

    // Execute searches with staggered timing to prevent popup blocking
    searches.forEach((search, index) => {
        setTimeout(search, index * 150);
    });
}

function searchAllGeolocation() {
    const masterValue = document.getElementById('geolocation-master').value;
    
    // Populate the search field if there's a value, otherwise just open all geolocation tools
    if (masterValue) {
        document.getElementById('geolocation-search').value = masterValue;
    }
    setTimeout(() => searchGeolocation(), 100);
}

// LinkedIn search function
function searchLinkedIn() {
    const query = document.getElementById('linkedin-search').value;
    if (!query) {
        showError('Please enter a name, company, title, or search term');
        return;
    }
    
    // Open ALL LinkedIn search engines with delays to avoid popup blocking
    const searches = [
        // People Search
        () => window.open('https://www.linkedin.com/search/results/people/?keywords=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.linkedin.com/pub/dir/?first=' + encodeURIComponent(query.split(' ')[0]) + '&last=' + encodeURIComponent(query.split(' ')[1] || ''), '_blank'),
        () => window.open('https://www.linkedin.com/search/results/people/?firstName=' + encodeURIComponent(query.split(' ')[0]) + '&lastName=' + encodeURIComponent(query.split(' ')[1] || ''), '_blank'),
        () => window.open('https://www.linkedin.com/search/results/people/?title=' + encodeURIComponent(query), '_blank'),
        
        // Company Search
        () => window.open('https://www.linkedin.com/search/results/companies/?keywords=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.linkedin.com/search/results/people/?currentCompany=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.linkedin.com/search/results/schools/?keywords=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.linkedin.com/search/results/groups/?keywords=' + encodeURIComponent(query), '_blank'),
        
        // Advanced Search
        () => window.open('https://www.linkedin.com/search/results/content/?keywords=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.linkedin.com/search/results/content/?datePosted=%22past-24h%22&keywords=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.linkedin.com/jobs/search/?keywords=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.linkedin.com/events/search/?keywords=' + encodeURIComponent(query), '_blank'),
        
        // Location-Based Search
        () => window.open('https://www.linkedin.com/search/results/people/?geoUrn=%5B%22103644278%22%5D&keywords=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.linkedin.com/search/results/people/?geoUrn=%5B%22101165590%22%5D&keywords=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.linkedin.com/search/results/people/?geoUrn=%5B%22105072130%22%5D&keywords=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.linkedin.com/search/results/people/?geoUrn=%5B%22101282230%22%5D&keywords=' + encodeURIComponent(query), '_blank'),
        
        // External Search Engines
        () => window.open('https://www.google.com/search?q=site:linkedin.com+' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.bing.com/search?q=site:linkedin.com+' + encodeURIComponent(query), '_blank'),
        () => window.open('https://yandex.com/search/?text=site:linkedin.com+' + encodeURIComponent(query), '_blank'),
        () => window.open('https://duckduckgo.com/?q=site:linkedin.com+' + encodeURIComponent(query), '_blank'),
        
        // Add custom search engines
        ...getCustomEngineSearches('linkedin', query)
    ];
    
    searches.forEach((search, index) => {
        setTimeout(search, index * 150);
    });
    
    const customCount = (customEngines.linkedin || []).length;
    const totalCount = searches.length;
    const builtinCount = searches.length - customCount;
    
    if (customCount > 0) {
        showSuccess(`Opening ${totalCount} LinkedIn search engines (${builtinCount} built-in + ${customCount} custom) for: ${query}`);
    } else {
        showSuccess(`Opening ${totalCount} LinkedIn search engines for: ${query}`);
    }
}

// Data breaches & leaks search function
function searchLeaks() {
    const query = document.getElementById('leaks-search').value;
    if (!query) {
        showError('Please enter an email, username, password, or domain');
        return;
    }
    
    // Open ALL breach/leak search engines with delays to avoid popup blocking
    const searches = [
        // Major Breach Databases
        () => window.open('https://haveibeenpwned.com/account/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://monitor.firefox.com/', '_blank'),
        () => window.open('https://www.dehashed.com/', '_blank'),
        () => window.open('https://leakcheck.io/', '_blank'),
        () => window.open('https://snusbase.com/', '_blank'),
        () => window.open('https://breachdirectory.org/', '_blank'),
        
        // Intelligence & Research Platforms
        () => window.open('https://intelx.io/', '_blank'),
        () => window.open('https://cybernews.com/personal-data-leak-check/', '_blank'),
        () => window.open('https://www.experian.com/help/identity-theft/', '_blank'),
        () => window.open('https://www.avast.com/hackcheck/', '_blank'),
        () => window.open('https://www.nordpass.com/data-breach-scanner/', '_blank'),
        
        // Credential & Password Checking
        () => window.open('https://passwords.google.com/checkup', '_blank'),
        () => window.open('https://1password.com/watchtower/', '_blank'),
        () => window.open('https://bitwarden.com/blog/have-you-been-pwned/', '_blank'),
        () => window.open('https://www.enpass.io/support/security-audit/', '_blank'),
        
        // Domain & Company Breach Search
        () => window.open('https://haveibeenpwned.com/domain/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.spycloud.com/check-your-exposure/', '_blank'),
        () => window.open('https://www.constella.ai/', '_blank'),
        () => window.open('https://riskiq.com/', '_blank'),
        
        // Paste Sites & Forums
        () => window.open('https://psbdmp.ws/', '_blank'),
        () => window.open('https://www.google.com/search?q="' + encodeURIComponent(query) + '" (inurl:pastebin OR inurl:ghostbin OR inurl:justpaste)', '_blank'),
        () => window.open('https://www.google.com/search?q="' + encodeURIComponent(query) + '" site:raidforums.com', '_blank'),
        () => window.open('https://www.google.com/search?q="' + encodeURIComponent(query) + '" (site:nulled.to OR site:cracked.to)', '_blank'),
        
        // Dark Web Monitoring
        () => window.open('https://www.google.com/search?q="' + encodeURIComponent(query) + '" "darkweb" OR "dark web" OR "onion"', '_blank'),
        () => window.open('https://www.inmotionhosting.com/support/security/check-if-your-data-dark-web/', '_blank'),
        () => window.open('https://www.experian.com/blogs/ask-experian/what-is-the-dark-web/', '_blank'),
        () => window.open('https://www.lifelock.com/learn-identity-theft-resources-what-is-dark-web-monitoring.html', '_blank'),
        
        // Add custom search engines
        ...getCustomEngineSearches('leaks', query)
    ];
    
    searches.forEach((search, index) => {
        setTimeout(search, index * 150);
    });
    
    const customCount = (customEngines.leaks || []).length;
    const totalCount = searches.length;
    const builtinCount = searches.length - customCount;
    
    if (customCount > 0) {
        showSuccess(`Opening ${totalCount} breach/leak databases (${builtinCount} built-in + ${customCount} custom) for: ${query}`);
    } else {
        showSuccess(`Opening ${totalCount} breach/leak databases for: ${query}`);
    }
}

// Documents search function
function searchDocuments() {
    const query = document.getElementById('documents-search').value;
    if (!query) {
        showError('Please enter document name, author, or keywords');
        return;
    }
    
    // Open ALL document search engines with delays to avoid popup blocking
    const searches = [
        // General Document Search
        () => window.open('https://www.google.com/search?q=filetype:pdf+' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.google.com/search?q=filetype:doc+' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.google.com/search?q=filetype:docx+' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.google.com/search?q=filetype:ppt+' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.google.com/search?q=filetype:xlsx+' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.google.com/search?q=filetype:txt+' + encodeURIComponent(query), '_blank'),
        
        // Academic & Research Documents
        () => window.open('https://scholar.google.com/scholar?q=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.jstor.org/action/doBasicSearch?Query=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.researchgate.net/search?q=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://arxiv.org/search/?query=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://pubmed.ncbi.nlm.nih.gov/?term=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.semanticscholar.org/search?q=' + encodeURIComponent(query), '_blank'),
        
        // Government & Legal Documents
        () => window.open('https://www.usa.gov/search?query=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.govinfo.gov/app/search?f%5B0%5D=title%3A' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.congress.gov/search?q=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.supremecourt.gov/', '_blank'),
        () => window.open('https://www.sec.gov/edgar/searchedgar/companysearch.html', '_blank'),
        () => window.open('https://www.courtlistener.com/?q=' + encodeURIComponent(query), '_blank'),
        
        // Document Repositories & Libraries
        () => window.open('https://archive.org/search.php?query=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.scribd.com/search?query=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.slideshare.net/search/slideshow?searchfrom=header&q=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.academia.edu/search?q=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://zenodo.org/search?page=1&size=20&q=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://figshare.com/search?q=' + encodeURIComponent(query), '_blank'),
        
        // Patents & Technical Documents
        () => window.open('https://patents.google.com/?q=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.uspto.gov/patents-application-process/search-patents', '_blank'),
        () => window.open('https://worldwide.espacenet.com/searchResults?submitted=true&locale=en_EP&DB=EPODOC&ST=quick&query=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.freepatentsonline.com/search.html?q=' + encodeURIComponent(query), '_blank'),
        
        // News & Reports
        () => window.open('https://www.documentcloud.org/public/search/' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.muckrock.com/foi/?q=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.wikileaks.org/search?query=' + encodeURIComponent(query), '_blank'),
        () => window.open('https://www.icij.org/search/?q=' + encodeURIComponent(query), '_blank'),
        
        // Add custom search engines
        ...getCustomEngineSearches('documents', query)
    ];
    
    searches.forEach((search, index) => {
        setTimeout(search, index * 150);
    });
    
    const customCount = (customEngines.documents || []).length;
    const totalCount = searches.length;
    const builtinCount = searches.length - customCount;
    
    if (customCount > 0) {
        showSuccess(`Opening ${totalCount} document search engines (${builtinCount} built-in + ${customCount} custom) for: ${query}`);
    } else {
        showSuccess(`Opening ${totalCount} document search engines for: ${query}`);
    }
}

function searchAllLeaks() {
    const masterValue = document.getElementById('leaks-master').value;
    if (!masterValue) {
        showError('Please enter a search term in the master search field');
        return;
    }
    
    document.getElementById('leaks-search').value = masterValue;
    setTimeout(() => searchLeaks(), 100);
}

function searchAllDocuments() {
    const masterValue = document.getElementById('documents-master').value;
    if (!masterValue) {
        showError('Please enter a search term in the master search field');
        return;
    }
    
    document.getElementById('documents-search').value = masterValue;
    setTimeout(() => searchDocuments(), 100);
}

// Settings Management System
let hiddenEngines = JSON.parse(localStorage.getItem('hiddenEngines')) || {};
let editedEngines = JSON.parse(localStorage.getItem('editedEngines')) || {};
let currentEditingEngine = null;

// Built-in engines database
const builtInEngines = {
    facebook: [
        {name: 'Facebook Search', url: 'https://www.facebook.com/search/top/?q={QUERY}'},
        {name: 'Facebook People', url: 'https://www.facebook.com/search/people/?q={QUERY}'},
        {name: 'Facebook Pages', url: 'https://www.facebook.com/search/pages/?q={QUERY}'},
        {name: 'Facebook Groups', url: 'https://www.facebook.com/search/groups/?q={QUERY}'},
        {name: 'Facebook Events', url: 'https://www.facebook.com/search/events/?q={QUERY}'},
        {name: 'Facebook Photos', url: 'https://www.facebook.com/search/photos/?q={QUERY}'},
        {name: 'Facebook Videos', url: 'https://www.facebook.com/search/videos/?q={QUERY}'},
        {name: 'Facebook Marketplace', url: 'https://www.facebook.com/marketplace/search/?query={QUERY}'},
        {name: 'Facebook Places', url: 'https://www.facebook.com/search/places/?q={QUERY}'},
        {name: 'Graph.tips', url: 'https://graph.tips/beta/'},
        {name: 'Lookup-ID', url: 'https://lookup-id.com/'},
        {name: 'FindMyFBID', url: 'https://findmyfbid.com/'},
        {name: 'Facebook ID Tool', url: 'https://commentpicker.com/find-facebook-id.php'},
        {name: 'FB Search Tool', url: 'https://www.osintcombine.com/facebook-search-tool'},
        {name: 'WhoPostedWhat', url: 'https://whopostedwhat.com/'},
        {name: 'StalkFace', url: 'https://stalkface.com/en/'},
        {name: 'Social Searcher', url: 'https://www.social-searcher.com/facebook-search/?q={QUERY}'},
        {name: 'SearchIsBack', url: 'https://searchisback.com/'},
        {name: 'IntelX Facebook', url: 'https://intelx.io/?s={QUERY}'},
        {name: 'Facebook Directory', url: 'https://www.facebook.com/directory/people/'}
    ],
    twitter: [
        {name: 'X/Twitter Search', url: 'https://x.com/search?q={QUERY}'},
        {name: 'X Latest', url: 'https://x.com/search?q={QUERY}&f=live'},
        {name: 'X Top', url: 'https://x.com/search?q={QUERY}&f=top'},
        {name: 'X People', url: 'https://x.com/search?q={QUERY}&f=user'},
        {name: 'X Photos', url: 'https://x.com/search?q={QUERY}&f=image'},
        {name: 'X Videos', url: 'https://x.com/search?q={QUERY}&f=video'},
        {name: 'Nitter', url: 'https://nitter.net/search?q={QUERY}'},
        {name: 'TweetDeck', url: 'https://tweetdeck.twitter.com/'},
        {name: 'Twitter Advanced Search', url: 'https://twitter.com/search-advanced'},
        {name: 'Social Bearing', url: 'https://socialbearing.com/search/{QUERY}'},
        {name: 'TweetBeaver', url: 'https://tweetbeaver.com/'},
        {name: 'Twitonomy', url: 'https://www.twitonomy.com/'},
        {name: 'Followerwonk', url: 'https://followerwonk.com/bio/?q={QUERY}'},
        {name: 'Mentionmapp', url: 'https://mentionmapp.com/#/search/{QUERY}'},
        {name: 'TruthNest', url: 'https://app.truthnest.com/'}
    ],
    instagram: [
        {name: 'Instagram Search', url: 'https://www.instagram.com/explore/tags/{QUERY}/'},
        {name: 'Instagram People', url: 'https://www.instagram.com/{QUERY}/'},
        {name: 'Picuki', url: 'https://www.picuki.com/profile/{QUERY}'},
        {name: 'Gramhir', url: 'https://gramhir.com/profile/{QUERY}'},
        {name: 'ImgInn', url: 'https://imginn.com/search/?q={QUERY}'},
        {name: 'Dumpor', url: 'https://dumpor.com/v/{QUERY}'},
        {name: 'InstaDP', url: 'https://www.instadp.com/profile/{QUERY}'},
        {name: 'StoriesDown', url: 'https://storiesdown.com/users/{QUERY}'},
        {name: 'StorySaver', url: 'https://www.storysaver.net/?q={QUERY}'},
        {name: 'InstaNavigation', url: 'https://instanavigation.com/profile/{QUERY}'},
        {name: 'Pixwox', url: 'https://www.pixwox.com/search/?q={QUERY}'},
        {name: 'SearchMyBio', url: 'https://www.searchmy.bio/search?q={QUERY}'}
    ],
    linkedin: [
        {name: 'LinkedIn People', url: 'https://www.linkedin.com/search/results/people/?keywords={QUERY}'},
        {name: 'LinkedIn Companies', url: 'https://www.linkedin.com/search/results/companies/?keywords={QUERY}'},
        {name: 'LinkedIn Jobs', url: 'https://www.linkedin.com/jobs/search/?keywords={QUERY}'},
        {name: 'LinkedIn Groups', url: 'https://www.linkedin.com/search/results/groups/?keywords={QUERY}'},
        {name: 'LinkedIn Schools', url: 'https://www.linkedin.com/search/results/schools/?keywords={QUERY}'},
        {name: 'LinkedIn Events', url: 'https://www.linkedin.com/search/results/events/?keywords={QUERY}'},
        {name: 'LinkedIn Content', url: 'https://www.linkedin.com/search/results/content/?keywords={QUERY}'},
        {name: 'LinkedIn Services', url: 'https://www.linkedin.com/search/results/services/?keywords={QUERY}'},
        {name: 'Google LinkedIn', url: 'https://www.google.com/search?q=site:linkedin.com+{QUERY}'},
        {name: 'Bing LinkedIn', url: 'https://www.bing.com/search?q=site:linkedin.com+{QUERY}'},
        {name: 'DuckDuckGo LinkedIn', url: 'https://duckduckgo.com/?q=site:linkedin.com+{QUERY}'},
        {name: 'LinkedIn X-Ray (Google)', url: 'https://www.google.com/search?q=site:linkedin.com/in+{QUERY}'},
        {name: 'LinkedIn Company X-Ray', url: 'https://www.google.com/search?q=site:linkedin.com/company+{QUERY}'},
        {name: 'RocketReach', url: 'https://rocketreach.co/search?name={QUERY}'},
        {name: 'Hunter.io', url: 'https://hunter.io/search/{QUERY}'},
        {name: 'SignalHire', url: 'https://www.signalhire.com/search/profiles?q={QUERY}'},
        {name: 'ContactOut', url: 'https://contactout.com/search/{QUERY}'},
        {name: 'Lusha', url: 'https://www.lusha.com/'},
        {name: 'Clearbit Connect', url: 'https://connect.clearbit.com/search?query={QUERY}'},
        {name: 'Find That Lead', url: 'https://findthatlead.com/search?q={QUERY}'},
        {name: 'Snov.io', url: 'https://snov.io/'},
        {name: 'Voila Norbert', url: 'https://www.voilanorbert.com/'},
        {name: 'AeroLeads', url: 'https://aeroleads.com/'},
        {name: 'LeadIQ', url: 'https://leadiq.com/'},
        {name: 'LinkedIn Sales Navigator', url: 'https://www.linkedin.com/sales/search/people?keywords={QUERY}'}
    ],
    username: [
        {name: 'Namechk', url: 'https://namechk.com/search?q={QUERY}'},
        {name: 'KnowEm', url: 'https://knowem.com/checkusernames.php?u={QUERY}'},
        {name: 'UserSearch.org', url: 'https://usersearch.org/results_normal.php?URL_username={QUERY}'},
        {name: 'WhatsMyName', url: 'https://whatsmyname.app/search/{QUERY}'},
        {name: 'Sherlock', url: 'https://sherlock-project.github.io/'},
        {name: 'Social Searcher', url: 'https://www.social-searcher.com/search-users/?q={QUERY}'},
        {name: 'IDCrawl', url: 'https://www.idcrawl.com/{QUERY}'},
        {name: 'CheckUsernames', url: 'https://checkusernames.com/?username={QUERY}'},
        {name: 'NameCheckr', url: 'https://www.namecheckr.com/search/{QUERY}'},
        {name: 'Instant Username Search', url: 'https://instantusername.com/#/{QUERY}'},
        {name: 'Lullar', url: 'https://lullar.com/?q={QUERY}'},
        {name: 'PeekYou Username', url: 'https://www.peekyou.com/username/{QUERY}'},
        {name: 'UserRecon', url: 'https://www.userrecon.com/search?query={QUERY}'},
        {name: 'Maigret', url: 'https://github.com/soxoj/maigret'},
        {name: 'OSINT Industries', url: 'https://osint.industries/search?q={QUERY}'},
        {name: 'IntelX Username', url: 'https://intelx.io/?s={QUERY}'},
        {name: 'Spokeo Username', url: 'https://www.spokeo.com/social/{QUERY}'},
        {name: 'ThatsThem Username', url: 'https://thatsthem.com/username/{QUERY}'},
        {name: 'WebMii', url: 'https://webmii.com/people?n={QUERY}'},
        {name: 'PimEyes', url: 'https://pimeyes.com/en'},
        {name: 'Social Blade', url: 'https://socialblade.com/search/search?query={QUERY}'},
        {name: 'NerdyData', url: 'https://nerdydata.com/search?query={QUERY}'},
        {name: 'Wayback Username', url: 'https://web.archive.org/web/*/{QUERY}'},
        {name: 'Reddit User Analyzer', url: 'https://reddit-user-analyser.netlify.app/#{QUERY}'},
        {name: 'GitHub', url: 'https://github.com/{QUERY}'},
        {name: 'GitLab', url: 'https://gitlab.com/{QUERY}'},
        {name: 'Bitbucket', url: 'https://bitbucket.org/{QUERY}/'},
        {name: 'Docker Hub', url: 'https://hub.docker.com/u/{QUERY}'},
        {name: 'PyPI', url: 'https://pypi.org/user/{QUERY}/'},
        {name: 'NPM', url: 'https://www.npmjs.com/~{QUERY}'},
        {name: 'RubyGems', url: 'https://rubygems.org/profiles/{QUERY}'},
        {name: 'Packagist', url: 'https://packagist.org/users/{QUERY}/'},
        {name: 'WordPress', url: 'https://profiles.wordpress.org/{QUERY}/'},
        {name: 'Medium', url: 'https://medium.com/@{QUERY}'},
        {name: 'Dev.to', url: 'https://dev.to/{QUERY}'},
        {name: 'Behance', url: 'https://www.behance.net/{QUERY}'},
        {name: 'Dribbble', url: 'https://dribbble.com/{QUERY}'},
        {name: 'CodePen', url: 'https://codepen.io/{QUERY}'},
        {name: 'Stack Overflow', url: 'https://stackoverflow.com/users/{QUERY}'},
        {name: 'HackerRank', url: 'https://www.hackerrank.com/{QUERY}'}
    ],
    name: [
        {name: 'Google', url: 'https://www.google.com/search?q="{QUERY}"'},
        {name: 'Bing', url: 'https://www.bing.com/search?q="{QUERY}"'},
        {name: 'DuckDuckGo', url: 'https://duckduckgo.com/?q="{QUERY}"'},
        {name: 'Yandex', url: 'https://yandex.com/search/?text="{QUERY}"'},
        {name: 'PeekYou', url: 'https://www.peekyou.com/{QUERY}'},
        {name: 'Pipl', url: 'https://pipl.com/search/?q={QUERY}'},
        {name: 'TruePeopleSearch', url: 'https://www.truepeoplesearch.com/results?name={QUERY}'},
        {name: 'FastPeopleSearch', url: 'https://www.fastpeoplesearch.com/name/{QUERY}'},
        {name: 'Whitepages', url: 'https://www.whitepages.com/name/{QUERY}'},
        {name: 'Spokeo', url: 'https://www.spokeo.com/{QUERY}'},
        {name: 'BeenVerified', url: 'https://www.beenverified.com/people/{QUERY}/'},
        {name: 'ThatsThem', url: 'https://thatsthem.com/name/{QUERY}'},
        {name: 'Zabasearch', url: 'https://www.zabasearch.com/people/{QUERY}/'},
        {name: 'Radaris', url: 'https://radaris.com/p/{QUERY}/'},
        {name: 'USSearch', url: 'https://www.ussearch.com/search/people/name/{QUERY}'},
        {name: 'PublicRecordsNow', url: 'https://www.publicrecordsnow.com/name/{QUERY}/'},
        {name: 'FamilyTreeNow', url: 'https://www.familytreenow.com/search/genealogy/results?first&last={QUERY}'},
        {name: 'MyLife', url: 'https://www.mylife.com/pub-search?name={QUERY}'},
        {name: 'Intelius', url: 'https://www.intelius.com/people-search/{QUERY}'},
        {name: 'PeopleSearchNow', url: 'https://www.peoplesearchnow.com/person/{QUERY}'},
        {name: 'CyberBackgroundChecks', url: 'https://www.cyberbackgroundchecks.com/people/{QUERY}'},
        {name: 'WebMii', url: 'https://webmii.com/people?n={QUERY}'},
        {name: 'Yasni', url: 'https://www.yasni.com/{QUERY}/check+people'},
        {name: 'Wink', url: 'https://www.wink.com/people/{QUERY}/'},
        {name: 'PeopleFinder', url: 'https://www.peoplefinder.com/searchresults.php?fn={QUERY}'},
        {name: 'USA People Search', url: 'https://usa-people-search.com/name/{QUERY}'},
        {name: 'SearchPeopleFree', url: 'https://www.searchpeoplefree.com/find/{QUERY}'},
        {name: 'Social Catfish', url: 'https://socialcatfish.com/'},
        {name: 'SpyFly', url: 'https://www.spyfly.com/people/search?name={QUERY}'},
        {name: 'PeopleLooker', url: 'https://www.peoplelooker.com/search?name={QUERY}'}
    ],
    email: [
        {name: 'Have I Been Pwned', url: 'https://haveibeenpwned.com/account/{QUERY}'},
        {name: 'Dehashed', url: 'https://www.dehashed.com/search?query={QUERY}'},
        {name: 'IntelX Email', url: 'https://intelx.io/?s={QUERY}'},
        {name: 'Hunter.io Email Finder', url: 'https://hunter.io/email-finder'},
        {name: 'EmailRep', url: 'https://emailrep.io/{QUERY}'},
        {name: 'Snov.io Email Finder', url: 'https://snov.io/email-finder'},
        {name: 'VoilaNorbert', url: 'https://www.voilanorbert.com/'},
        {name: 'FindThatEmail', url: 'https://findthat.email/'},
        {name: 'EmailHippo', url: 'https://tools.emailhippo.com/'},
        {name: 'VerifyEmailAddress', url: 'https://www.verifyemailaddress.org/'},
        {name: 'Email Checker', url: 'https://email-checker.net/'},
        {name: 'Captain Verify', url: 'https://captainverify.com/'},
        {name: 'Clearbit Connect', url: 'https://connect.clearbit.com/'},
        {name: 'Anymail Finder', url: 'https://anymailfinder.com/'},
        {name: 'FindEmails', url: 'https://www.findemails.com/'},
        {name: 'RocketReach', url: 'https://rocketreach.co/'},
        {name: 'Lusha', url: 'https://www.lusha.com/'},
        {name: 'ContactOut', url: 'https://contactout.com/'},
        {name: 'Skrapp', url: 'https://www.skrapp.io/'},
        {name: 'Prospect.io', url: 'https://prospect.io/'},
        {name: 'Snovio Email Verifier', url: 'https://snov.io/email-verifier'},
        {name: 'NeverBounce', url: 'https://neverbounce.com/'},
        {name: 'ZeroBounce', url: 'https://www.zerobounce.net/'},
        {name: 'BriteVerify', url: 'https://www.validity.com/products/briteverify/'},
        {name: 'Kickbox', url: 'https://kickbox.com/'},
        {name: 'EmailListVerify', url: 'https://www.emaillistverify.com/'},
        {name: 'TheChecker', url: 'https://thechecker.co/'},
        {name: 'Mailboxlayer', url: 'https://mailboxlayer.com/'},
        {name: 'QuickEmailVerification', url: 'https://quickemailverification.com/'},
        {name: 'Email Permutator', url: 'https://www.policeone.com/police-products/software/Email-Permutator/'},
        {name: 'Google Search', url: 'https://www.google.com/search?q="{QUERY}"'},
        {name: 'PGP Key Servers', url: 'https://keyserver.ubuntu.com/pks/lookup?search={QUERY}&op=index'},
        {name: 'Gravatar', url: 'https://en.gravatar.com/{QUERY}'},
        {name: 'FullContact', url: 'https://www.fullcontact.com/'}
    ],
    phone: [
        {name: 'TrueCaller', url: 'https://www.truecaller.com/search/{QUERY}'},
        {name: 'WhitePages', url: 'https://www.whitepages.com/phone/{QUERY}'},
        {name: 'WhoCalld', url: 'https://whocalld.com/+{QUERY}'},
        {name: 'CallerName', url: 'https://callername.com/{QUERY}'},
        {name: 'SpyDialer', url: 'https://www.spydialer.com/default.aspx?Phone={QUERY}'},
        {name: 'NumLookup', url: 'https://www.numlookup.com/{QUERY}'},
        {name: 'PhoneLookup', url: 'https://www.phonelookup.com/{QUERY}/'},
        {name: 'Reverse Phone Lookup', url: 'https://www.reversephonelookup.com/{QUERY}'},
        {name: 'ZabaSearch', url: 'https://www.zabasearch.com/phone/{QUERY}/'},
        {name: 'USPhoneBook', url: 'https://www.usphonebook.com/{QUERY}'},
        {name: 'ThatsThem Phone', url: 'https://thatsthem.com/phone/{QUERY}'},
        {name: 'FastPeopleSearch Phone', url: 'https://www.fastpeoplesearch.com/phone/{QUERY}'},
        {name: 'Radaris Phone', url: 'https://radaris.com/phone/{QUERY}'},
        {name: 'BeenVerified Phone', url: 'https://www.beenverified.com/phone/{QUERY}/'},
        {name: 'Spokeo Phone', url: 'https://www.spokeo.com/phone/{QUERY}'},
        {name: 'TruePeopleSearch Phone', url: 'https://www.truepeoplesearch.com/results?phoneno={QUERY}'},
        {name: 'PhoneInfoga', url: 'https://demo.phoneinfoga.crvx.fr/'},
        {name: 'Sync.me', url: 'https://sync.me/'},
        {name: 'GetContact', url: 'https://www.getcontact.com/'},
        {name: 'Eyecon', url: 'https://www.eyecon-app.com/'},
        {name: 'CallerSmart', url: 'https://www.callersmart.com/'},
        {name: 'Mr. Number', url: 'https://mrnumber.com/'},
        {name: 'WhoseNumber', url: 'https://www.whose-number.com/'},
        {name: 'PhoneNumberLookupFree', url: 'https://www.phonenumberlookupfree.com/'},
        {name: 'WhoCallsMe', url: 'https://www.whocallsme.com/'},
        {name: 'CallTrackingMetrics', url: 'https://www.calltrackingmetrics.com/'},
        {name: 'Google Search Phone', url: 'https://www.google.com/search?q="{QUERY}"'},
        {name: 'Bing Phone Search', url: 'https://www.bing.com/search?q="{QUERY}"'},
        {name: 'DuckDuckGo Phone', url: 'https://duckduckgo.com/?q="{QUERY}"'},
        {name: 'Facebook Phone Search', url: 'https://www.facebook.com/search/top/?q={QUERY}'},
        {name: 'LinkedIn Phone Search', url: 'https://www.linkedin.com/search/results/all/?keywords={QUERY}'},
        {name: 'Twitter Phone Search', url: 'https://twitter.com/search?q={QUERY}'},
        {name: 'Instagram Phone', url: 'https://www.instagram.com/explore/tags/{QUERY}/'},
        {name: 'Should I Answer', url: 'https://www.shouldianswer.com/phone-number/{QUERY}'},
        {name: 'RevealName', url: 'https://www.revealname.com/'},
        {name: 'NumLooker', url: 'https://www.numlooker.com/'},
        {name: 'SearchBug Phone', url: 'https://www.searchbug.com/tools/reverse-phone-lookup.aspx'},
        {name: 'AnyWho', url: 'https://www.anywho.com/reverse-phone-lookup'},
        {name: 'Intelius Phone', url: 'https://www.intelius.com/reverse-phone-lookup/'},
        {name: 'PeopleFinder Phone', url: 'https://www.peoplefinder.com/reverse-phone-lookup.html'},
        {name: 'CheckThem Phone', url: 'https://checkthem.com/phone-number-lookup/'},
        {name: 'PeopleLooker Phone', url: 'https://www.peoplelooker.com/phone-lookup'},
        {name: 'CocoFinder Phone', url: 'https://cocofinder.com/reverse-phone-lookup'},
        {name: 'InstantCheckmate Phone', url: 'https://www.instantcheckmate.com/reverse-phone-lookup/'},
        {name: 'Pipl Phone', url: 'https://pipl.com/search/?q={QUERY}'},
        {name: 'Verispy Phone', url: 'https://www.verispy.com/phone/{QUERY}'},
        {name: 'CellRevealer', url: 'https://www.cellrevealer.com/'},
        {name: 'PhoneDetective', url: 'https://www.phonedetective.com/'},
        {name: 'IntelTechniques Phone', url: 'https://inteltechniques.com/tools/Phone.html'},
        {name: 'OSINT Combine Phone', url: 'https://www.osintcombine.com/reverse-phone-lookup'}
    ],
    address: [
        {name: 'Google Maps', url: 'https://www.google.com/maps/search/{QUERY}'},
        {name: 'Bing Maps', url: 'https://www.bing.com/maps?q={QUERY}'},
        {name: 'OpenStreetMap', url: 'https://www.openstreetmap.org/search?query={QUERY}'},
        {name: 'Mapquest', url: 'https://www.mapquest.com/search/results?query={QUERY}'},
        {name: 'Here Maps', url: 'https://wego.here.com/search/{QUERY}'},
        {name: 'Apple Maps', url: 'https://maps.apple.com/?q={QUERY}'},
        {name: 'Waze', url: 'https://www.waze.com/live-map?q={QUERY}'},
        {name: 'Zillow', url: 'https://www.zillow.com/homes/{QUERY}_rb/'},
        {name: 'Realtor', url: 'https://www.realtor.com/realestateandhomes-search/{QUERY}'},
        {name: 'Redfin', url: 'https://www.redfin.com/stingray/do/query-location?location={QUERY}'},
        {name: 'Trulia', url: 'https://www.trulia.com/for_sale/{QUERY}/'},
        {name: 'Apartments.com', url: 'https://www.apartments.com/search/?query={QUERY}'},
        {name: 'WhitePages Address', url: 'https://www.whitepages.com/address/{QUERY}'},
        {name: 'BeenVerified Address', url: 'https://www.beenverified.com/property/{QUERY}/'},
        {name: 'ThatsThem Address', url: 'https://thatsthem.com/address/{QUERY}'},
        {name: 'FastPeopleSearch Address', url: 'https://www.fastpeoplesearch.com/address/{QUERY}'},
        {name: 'Spokeo Address', url: 'https://www.spokeo.com/address/{QUERY}'},
        {name: 'TruePeopleSearch Address', url: 'https://www.truepeoplesearch.com/results?streetaddress={QUERY}'},
        {name: 'Melissa Lookups', url: 'https://www.melissa.com/v2/lookups/address/{QUERY}/'},
        {name: 'USPhoneBook Address', url: 'https://www.usphonebook.com/address/{QUERY}'},
        {name: 'Radaris Address', url: 'https://radaris.com/address/{QUERY}'},
        {name: 'SearchBug Address', url: 'https://www.searchbug.com/tools/address-search.aspx'},
        {name: 'PeopleFinder Address', url: 'https://www.peoplefinder.com/address-lookup.html'},
        {name: 'Homemetry', url: 'https://homemetry.com/search?address={QUERY}'},
        {name: 'NeighborWho', url: 'https://www.neighborwho.com/search/address/{QUERY}'},
        {name: 'County Records', url: 'https://publicrecords.searchsystems.net/'},
        {name: 'Property Shark', url: 'https://www.propertyshark.com/mason/text/Search.html?search_token={QUERY}'},
        {name: 'RealtyTrac', url: 'https://www.realtytrac.com/mapsearch/{QUERY}'},
        {name: 'BlockShopper', url: 'https://blockshopper.com/'},
        {name: 'Homes.com', url: 'https://www.homes.com/search/{QUERY}/'},
        {name: 'Google Earth', url: 'https://earth.google.com/web/search/{QUERY}'},
        {name: 'Instant Google Street View', url: 'https://www.instantstreetview.com/@{QUERY}'},
        {name: 'Street View Maps', url: 'https://streetviewmaps.com/'},
        {name: 'Google Street View', url: 'https://www.google.com/maps/@?api=1&map_action=pano&parameters'},
        {name: 'ShowMyStreet', url: 'https://showmystreet.com/'},
        {name: 'City-Data', url: 'https://www.city-data.com/'},
        {name: 'AreaVibes', url: 'https://www.areavibes.com/search/?q={QUERY}'},
        {name: 'Neighborhood Scout', url: 'https://www.neighborhoodscout.com/'},
        {name: 'Walk Score', url: 'https://www.walkscore.com/score/{QUERY}'},
        {name: 'Crime Reports', url: 'https://www.crimereports.com/'},
        {name: 'SpotCrime', url: 'https://spotcrime.com/'},
        {name: 'Family Watchdog', url: 'https://www.familywatchdog.us/'},
        {name: 'Sex Offender Registry', url: 'https://www.nsopw.gov/'},
        {name: 'IntelTechniques Address', url: 'https://inteltechniques.com/tools/Real_Estate.html'},
        {name: 'Pipl Address', url: 'https://pipl.com/search/?q={QUERY}'},
        {name: 'Creepy', url: 'https://www.geocreepy.com/'},
        {name: 'Echosec', url: 'https://www.echosec.net/'},
        {name: 'Geofeedia', url: 'https://geofeedia.com/'},
        {name: 'LocationIQ', url: 'https://locationiq.com/'},
        {name: 'Mapillary', url: 'https://www.mapillary.com/'}
    ],
    domain: [
        {name: 'WHOIS Lookup', url: 'https://www.whois.com/whois/{QUERY}'},
        {name: 'DomainTools', url: 'https://whois.domaintools.com/{QUERY}'},
        {name: 'ICANN WHOIS', url: 'https://lookup.icann.org/lookup?name={QUERY}'},
        {name: 'DNS Lookup', url: 'https://mxtoolbox.com/SuperTool.aspx?action=dns:{QUERY}'},
        {name: 'Shodan', url: 'https://www.shodan.io/search?query={QUERY}'},
        {name: 'Censys', url: 'https://search.censys.io/search?resource=hosts&q={QUERY}'},
        {name: 'SecurityTrails', url: 'https://securitytrails.com/domain/{QUERY}/dns'},
        {name: 'VirusTotal', url: 'https://www.virustotal.com/gui/domain/{QUERY}'},
        {name: 'URLVoid', url: 'https://www.urlvoid.com/scan/{QUERY}/'},
        {name: 'ThreatCrowd', url: 'https://www.threatcrowd.org/domain.php?domain={QUERY}'},
        {name: 'AlienVault OTX', url: 'https://otx.alienvault.com/indicator/domain/{QUERY}'},
        {name: 'RiskIQ', url: 'https://community.riskiq.com/search/{QUERY}'},
        {name: 'IBM X-Force', url: 'https://exchange.xforce.ibmcloud.com/url/{QUERY}'},
        {name: 'Hybrid Analysis', url: 'https://www.hybrid-analysis.com/search?query={QUERY}'},
        {name: 'ThreatMiner', url: 'https://www.threatminer.org/domain.php?q={QUERY}'},
        {name: 'Robtex', url: 'https://www.robtex.com/dns-lookup/{QUERY}'},
        {name: 'DNSdumpster', url: 'https://dnsdumpster.com/'},
        {name: 'ViewDNS', url: 'https://viewdns.info/whois/?domain={QUERY}'},
        {name: 'Netcraft', url: 'https://sitereport.netcraft.com/?url={QUERY}'},
        {name: 'BGP Toolkit', url: 'https://bgp.he.net/dns/{QUERY}'},
        {name: 'DNSlytics', url: 'https://dnslytics.com/domain/{QUERY}'},
        {name: 'Spyse', url: 'https://spyse.com/target/domain/{QUERY}'},
        {name: 'BuiltWith', url: 'https://builtwith.com/{QUERY}'},
        {name: 'Wappalyzer', url: 'https://www.wappalyzer.com/lookup/{QUERY}'},
        {name: 'W3Techs', url: 'https://w3techs.com/sites/info/{QUERY}'},
        {name: 'SimilarWeb', url: 'https://www.similarweb.com/website/{QUERY}/'},
        {name: 'Alexa', url: 'https://www.alexa.com/siteinfo/{QUERY}'},
        {name: 'Archive.org', url: 'https://web.archive.org/web/*/{QUERY}'},
        {name: 'Archive.today', url: 'https://archive.today/{QUERY}'},
        {name: 'CachedView', url: 'https://cachedview.com/'},
        {name: 'Google Cache', url: 'https://webcache.googleusercontent.com/search?q=cache:{QUERY}'},
        {name: 'Common Crawl', url: 'https://commoncrawl.org/'},
        {name: 'PublicWWW', url: 'https://publicwww.com/websites/{QUERY}/'},
        {name: 'NerdyData', url: 'https://nerdydata.com/reports/{QUERY}'},
        {name: 'Majestic', url: 'https://majestic.com/reports/site-explorer?q={QUERY}'},
        {name: 'Ahrefs', url: 'https://ahrefs.com/site-explorer/{QUERY}'},
        {name: 'Moz', url: 'https://moz.com/domain-analysis?site={QUERY}'},
        {name: 'SEMrush', url: 'https://www.semrush.com/analytics/overview/?q={QUERY}'},
        {name: 'SpyFu', url: 'https://www.spyfu.com/overview/domain?query={QUERY}'},
        {name: 'Serpstat', url: 'https://serpstat.com/domain/{QUERY}/'},
        {name: 'BuzzSumo', url: 'https://app.buzzsumo.com/research/domain/{QUERY}'},
        {name: 'Google Transparency', url: 'https://transparencyreport.google.com/safe-browsing/search?url={QUERY}'},
        {name: 'Norton Safe Web', url: 'https://safeweb.norton.com/report/show?url={QUERY}'},
        {name: 'McAfee SiteAdvisor', url: 'https://www.siteadvisor.com/sitereport.html?url={QUERY}'},
        {name: 'Sucuri SiteCheck', url: 'https://sitecheck.sucuri.net/results/{QUERY}'},
        {name: 'Quttera', url: 'https://quttera.com/sitescan/{QUERY}'},
        {name: 'SSL Labs', url: 'https://www.ssllabs.com/ssltest/analyze.html?d={QUERY}'},
        {name: 'SSL Shopper', url: 'https://www.sslshopper.com/ssl-checker.html#hostname={QUERY}'},
        {name: 'Why No HTTPS', url: 'https://whynohttps.com/'},
        {name: 'HTTPS Checker', url: 'https://www.websiteplanet.com/webtools/ssl-checker/'},
        {name: 'crt.sh', url: 'https://crt.sh/?q={QUERY}'},
        {name: 'Certificate Search', url: 'https://censys.io/certificates?q={QUERY}'},
        {name: 'Sublist3r', url: 'https://github.com/aboul3la/Sublist3r'},
        {name: 'Subfinder', url: 'https://github.com/projectdiscovery/subfinder'},
        {name: 'Amass', url: 'https://github.com/OWASP/Amass'},
        {name: 'Fierce', url: 'https://github.com/mschwager/fierce'},
        {name: 'Knockpy', url: 'https://github.com/guelfoweb/knock'},
        {name: 'DNSRecon', url: 'https://github.com/darkoperator/dnsrecon'},
        {name: 'MassDNS', url: 'https://github.com/blechschmidt/massdns'},
        {name: 'Aquatone', url: 'https://github.com/michenriksen/aquatone'},
        {name: 'EyeWitness', url: 'https://github.com/FortyNorthSecurity/EyeWitness'},
        {name: 'HTTProbe', url: 'https://github.com/tomnomnom/httprobe'},
        {name: 'Dirsearch', url: 'https://github.com/maurosoria/dirsearch'},
        {name: 'Gobuster', url: 'https://github.com/OJ/gobuster'},
        {name: 'FFuF', url: 'https://github.com/ffuf/ffuf'},
        {name: 'Nikto', url: 'https://github.com/sullo/nikto'},
        {name: 'Nmap', url: 'https://nmap.org/'},
        {name: 'Masscan', url: 'https://github.com/robertdavidgraham/masscan'},
        {name: 'Zmap', url: 'https://github.com/zmap/zmap'},
        {name: 'WhatWeb', url: 'https://github.com/urbanadventurer/WhatWeb'},
        {name: 'Recon-ng', url: 'https://github.com/lanmaster53/recon-ng'},
        {name: 'theHarvester', url: 'https://github.com/laramies/theHarvester'},
        {name: 'SpiderFoot', url: 'https://github.com/smicallef/spiderfoot'},
        {name: 'OSINT Framework', url: 'https://osintframework.com/'},
        {name: 'IntelTechniques Domain', url: 'https://inteltechniques.com/tools/Domain.html'},
        {name: 'PulseDive', url: 'https://pulsedive.com/indicator/?ioc={QUERY}'},
        {name: 'GreyNoise', url: 'https://viz.greynoise.io/query/?gnql={QUERY}'},
        {name: 'Fofa', url: 'https://fofa.so/result?q={QUERY}'},
        {name: 'ZoomEye', url: 'https://www.zoomeye.org/searchResult?q={QUERY}'},
        {name: 'BinaryEdge', url: 'https://app.binaryedge.io/services/query?q={QUERY}'},
        {name: 'Onyphe', url: 'https://www.onyphe.io/search?q={QUERY}'},
        {name: 'FullHunt', url: 'https://fullhunt.io/search?query={QUERY}'},
        {name: 'Criminal IP', url: 'https://www.criminalip.io/domain/report?query={QUERY}'}
    ],
    ip: [
        {name: 'IP Info', url: 'https://ipinfo.io/{QUERY}'},
        {name: 'IPLocation', url: 'https://www.iplocation.net/ip-lookup?query={QUERY}'},
        {name: 'WhatIsMyIPAddress', url: 'https://whatismyipaddress.com/ip/{QUERY}'},
        {name: 'IP2Location', url: 'https://www.ip2location.com/demo/{QUERY}'},
        {name: 'IPVoid', url: 'https://www.ipvoid.com/ip-blacklist-check/?ip={QUERY}'},
        {name: 'AbuseIPDB', url: 'https://www.abuseipdb.com/check/{QUERY}'},
        {name: 'Shodan IP', url: 'https://www.shodan.io/host/{QUERY}'},
        {name: 'Censys IP', url: 'https://search.censys.io/hosts/{QUERY}'},
        {name: 'VirusTotal IP', url: 'https://www.virustotal.com/gui/ip-address/{QUERY}'},
        {name: 'ThreatCrowd IP', url: 'https://www.threatcrowd.org/ip.php?ip={QUERY}'},
        {name: 'AlienVault OTX IP', url: 'https://otx.alienvault.com/indicator/ip/{QUERY}'},
        {name: 'IBM X-Force IP', url: 'https://exchange.xforce.ibmcloud.com/ip/{QUERY}'},
        {name: 'GreyNoise IP', url: 'https://viz.greynoise.io/ip/{QUERY}'},
        {name: 'BGP Toolkit IP', url: 'https://bgp.he.net/ip/{QUERY}'},
        {name: 'IPQualityScore', url: 'https://www.ipqualityscore.com/free-ip-lookup-proxy-vpn-test/lookup/{QUERY}'},
        {name: 'MaxMind', url: 'https://www.maxmind.com/en/geoip-demo'},
        {name: 'Whois IP', url: 'https://www.whois.com/whois/{QUERY}'},
        {name: 'RIPE Database', url: 'https://apps.db.ripe.net/db-web-ui/query?searchtext={QUERY}'},
        {name: 'ARIN Whois', url: 'https://whois.arin.net/ui/query.do?queryinput={QUERY}'},
        {name: 'APNIC Whois', url: 'https://wq.apnic.net/apnic-bin/whois.pl?searchtext={QUERY}'},
        {name: 'LACNIC Whois', url: 'https://lacnic.net/cgi-bin/lacnic/whois?lg=EN&query={QUERY}'},
        {name: 'AFRINIC Whois', url: 'https://afrinic.net/whois?searchtext={QUERY}'},
        {name: 'Robtex IP', url: 'https://www.robtex.com/ip-lookup/{QUERY}'},
        {name: 'DNSlytics IP', url: 'https://dnslytics.com/ip/{QUERY}'},
        {name: 'SecurityTrails IP', url: 'https://securitytrails.com/list/ip/{QUERY}'},
        {name: 'RiskIQ IP', url: 'https://community.riskiq.com/search/{QUERY}/resolutions'},
        {name: 'ThreatMiner IP', url: 'https://www.threatminer.org/host.php?q={QUERY}'},
        {name: 'Talos Intelligence', url: 'https://talosintelligence.com/reputation_center/lookup?search={QUERY}'},
        {name: 'URLVoid IP', url: 'https://www.urlvoid.com/ip/{QUERY}/'},
        {name: 'Fortiguard', url: 'https://www.fortiguard.com/webfilter?q={QUERY}'},
        {name: 'BrightCloud', url: 'https://www.brightcloud.com/tools/url-ip-lookup.php'},
        {name: 'ThreatLog', url: 'https://www.threatlog.com/ip/{QUERY}'},
        {name: 'Pulsedive IP', url: 'https://pulsedive.com/indicator/?ioc={QUERY}'},
        {name: 'IntelOwl', url: 'https://github.com/intelowlproject/IntelOwl'},
        {name: 'Spamhaus', url: 'https://www.spamhaus.org/query/ip/{QUERY}'},
        {name: 'Barracuda', url: 'https://www.barracudacentral.org/lookups/lookup-reputation'},
        {name: 'SURBL', url: 'https://www.surbl.org/surbl-analysis'},
        {name: 'Project Honey Pot', url: 'https://www.projecthoneypot.org/ip_{QUERY}'},
        {name: 'StopForumSpam', url: 'https://www.stopforumspam.com/search/{QUERY}'},
        {name: 'BotScout', url: 'https://botscout.com/search.htm?sterm={QUERY}'},
        {name: 'IPHub', url: 'https://iphub.info/'},
        {name: 'IP2Proxy', url: 'https://www.ip2proxy.com/'},
        {name: 'VPNapi', url: 'https://vpnapi.io/api/{QUERY}'},
        {name: 'Scamalytics', url: 'https://scamalytics.com/ip/{QUERY}'},
        {name: 'IPHunter', url: 'https://www.iphunter.info/'},
        {name: 'IPQS Proxy', url: 'https://www.ipqualityscore.com/free-ip-lookup-proxy-vpn-test'},
        {name: 'Proxy Check', url: 'https://proxycheck.io/v2/{QUERY}'},
        {name: 'GetIPIntel', url: 'https://getipintel.net/'},
        {name: 'IP Registry', url: 'https://ipregistry.co/'}
    ],
    image: [
        {name: 'Google Images', url: 'https://www.google.com/searchbyimage?image_url={QUERY}'},
        {name: 'TinEye', url: 'https://tineye.com/search?url={QUERY}'},
        {name: 'Yandex Images', url: 'https://yandex.com/images/search?rpt=imageview&url={QUERY}'},
        {name: 'Bing Visual Search', url: 'https://www.bing.com/visualsearch'},
        {name: 'Baidu Images', url: 'https://image.baidu.com/'},
        {name: 'Sogou Images', url: 'https://pic.sogou.com/'},
        {name: 'PimEyes', url: 'https://pimeyes.com/en'},
        {name: 'FaceCheck.ID', url: 'https://facecheck.id/'},
        {name: 'Search4faces', url: 'https://search4faces.com/'},
        {name: 'FindFace', url: 'https://findface.pro/'},
        {name: 'Betaface', url: 'https://www.betaface.com/demo.html'},
        {name: 'PicTriev', url: 'http://www.pictriev.com/'},
        {name: 'FaceFirst', url: 'https://www.facefirst.com/'},
        {name: 'Amazon Rekognition', url: 'https://aws.amazon.com/rekognition/'},
        {name: 'Clarifai', url: 'https://www.clarifai.com/'},
        {name: 'IBM Watson Visual', url: 'https://www.ibm.com/watson/services/visual-recognition/'},
        {name: 'Microsoft Azure Face', url: 'https://azure.microsoft.com/en-us/services/cognitive-services/face/'},
        {name: 'Face++', url: 'https://www.faceplusplus.com/'},
        {name: 'Kairos', url: 'https://www.kairos.com/'},
        {name: 'SkyBiometry', url: 'https://skybiometry.com/'},
        {name: 'NtechLab', url: 'https://ntechlab.com/'},
        {name: 'Trueface', url: 'https://www.trueface.ai/'},
        {name: 'DeepFace', url: 'https://github.com/serengil/deepface'},
        {name: 'FaceNet', url: 'https://github.com/davidsandberg/facenet'},
        {name: 'OpenCV', url: 'https://opencv.org/'},
        {name: 'Dlib', url: 'http://dlib.net/'},
        {name: 'Forensically', url: 'https://29a.ch/photo-forensics/'},
        {name: 'FotoForensics', url: 'https://fotoforensics.com/'},
        {name: 'Izitru', url: 'https://www.izitru.com/'},
        {name: 'Jeffrey\'s Exif Viewer', url: 'http://exif.regex.info/exif.cgi'},
        {name: 'Exif.co', url: 'https://exif.co/'},
        {name: 'Pic2Map', url: 'https://www.pic2map.com/'},
        {name: 'GeoImgr', url: 'https://www.geoimgr.com/'},
        {name: 'Verexif', url: 'https://www.verexif.com/'},
        {name: 'InVID', url: 'https://www.invid-project.eu/'},
        {name: 'RevEye', url: 'https://chrome.google.com/webstore/detail/reveye-reverse-image-sear/keaaclcjhehbbapnphnmpiklalfhelgf'},
        {name: 'Image Raider', url: 'https://infringement.report/api/raider-reverse-image-search/'},
        {name: 'Duplichecker', url: 'https://www.duplichecker.com/reverse-image-search.php'},
        {name: 'Labnol', url: 'https://www.labnol.org/reverse/'}
    ],
    video: [
        {name: 'YouTube', url: 'https://www.youtube.com/results?search_query={QUERY}'},
        {name: 'Vimeo', url: 'https://vimeo.com/search?q={QUERY}'},
        {name: 'Dailymotion', url: 'https://www.dailymotion.com/search/{QUERY}'},
        {name: 'TikTok', url: 'https://www.tiktok.com/search?q={QUERY}'},
        {name: 'Facebook Video', url: 'https://www.facebook.com/watch/search/?q={QUERY}'},
        {name: 'Instagram Reels', url: 'https://www.instagram.com/reels/videos/{QUERY}/'},
        {name: 'Twitter Video', url: 'https://twitter.com/search?q={QUERY}%20filter%3Anative_video'},
        {name: 'Twitch', url: 'https://www.twitch.tv/search?term={QUERY}'},
        {name: 'LiveLeak', url: 'https://www.liveleak.com/browse?q={QUERY}'},
        {name: 'Metacafe', url: 'https://www.metacafe.com/videos_about/{QUERY}/'},
        {name: 'Veoh', url: 'https://www.veoh.com/find/{QUERY}'},
        {name: 'Break', url: 'https://www.break.com/search/{QUERY}'},
        {name: 'BitChute', url: 'https://www.bitchute.com/search/?query={QUERY}'},
        {name: 'Rumble', url: 'https://rumble.com/search/video?q={QUERY}'},
        {name: 'Odysee', url: 'https://odysee.com/$/search?q={QUERY}'},
        {name: 'PeerTube', url: 'https://sepiasearch.org/?search={QUERY}'},
        {name: 'DTube', url: 'https://d.tube/#!/s/{QUERY}'},
        {name: 'LBRY', url: 'https://lbry.tv/$/search?q={QUERY}'},
        {name: 'Brighteon', url: 'https://www.brighteon.com/search?query={QUERY}'},
        {name: 'Gab TV', url: 'https://tv.gab.com/search?q={QUERY}'},
        {name: 'Minds', url: 'https://www.minds.com/search?q={QUERY}'},
        {name: 'Parler', url: 'https://parler.com/search?q={QUERY}'},
        {name: 'InVID', url: 'https://www.invid-project.eu/'},
        {name: 'Amnesty YouTube DataViewer', url: 'https://citizenevidence.amnestyusa.org/'},
        {name: 'YouTube Metadata', url: 'https://mattw.io/youtube-metadata/'},
        {name: 'YouTube Geofind', url: 'https://mattw.io/youtube-geofind/'},
        {name: 'Montage', url: 'https://montage.meedan.com/'},
        {name: 'Video Reverse Search', url: 'https://www.videoreverseengine.com/'},
        {name: 'Frame by Frame', url: 'https://www.watchframebyframe.com/'}
    ],
    paste: [
        {name: 'Pastebin', url: 'https://pastebin.com/search?q={QUERY}'},
        {name: 'GitHub Gist', url: 'https://gist.github.com/search?q={QUERY}'},
        {name: 'GitLab Snippets', url: 'https://gitlab.com/search?search={QUERY}&nav_source=navbar&project_id=&group_id=&scope=snippets'},
        {name: 'Bitbucket Snippets', url: 'https://bitbucket.org/snippets/?q={QUERY}'},
        {name: 'Ghostbin', url: 'https://ghostbin.com/'},
        {name: 'Hastebin', url: 'https://hastebin.com/'},
        {name: 'Rentry', url: 'https://rentry.co/'},
        {name: 'ControlC', url: 'https://controlc.com/'},
        {name: 'JSFiddle', url: 'https://jsfiddle.net/search?q={QUERY}'},
        {name: 'CodePen', url: 'https://codepen.io/search/pens?q={QUERY}'},
        {name: 'JSBin', url: 'https://jsbin.com/'},
        {name: 'Ideone', url: 'https://ideone.com/'},
        {name: 'Codepad', url: 'http://codepad.org/'},
        {name: 'Ubuntu Pastebin', url: 'https://pastebin.ubuntu.com/'},
        {name: 'Debian Paste', url: 'https://paste.debian.net/'},
        {name: 'KDE Paste', url: 'https://paste.kde.org/'},
        {name: 'OpenSUSE Paste', url: 'https://paste.opensuse.org/'},
        {name: 'CentOS Paste', url: 'https://paste.centos.org/'},
        {name: 'Fedora Paste', url: 'https://paste.fedoraproject.org/'},
        {name: 'Google Paste Search', url: 'https://www.google.com/search?q=site:pastebin.com+{QUERY}'},
        {name: 'PasteBeen', url: 'https://pastebeen.com/'},
        {name: 'IntelX Pastes', url: 'https://intelx.io/?s={QUERY}'},
        {name: 'Have I Been Pwned Pastes', url: 'https://haveibeenpwned.com/Pastes'},
        {name: 'Psbdmp', url: 'https://psbdmp.ws/'},
        {name: 'SkidBin', url: 'https://skidbin.net/search?q={QUERY}'}
    ],
    leaks: [
        {name: 'Have I Been Pwned', url: 'https://haveibeenpwned.com/account/{QUERY}'},
        {name: 'Dehashed', url: 'https://www.dehashed.com/search?query={QUERY}'},
        {name: 'LeakCheck', url: 'https://leakcheck.io/'},
        {name: 'SnusBase', url: 'https://snusbase.com/search'},
        {name: 'LeakedSource', url: 'https://www.leakedsource.ru/'},
        {name: 'WeLeakInfo', url: 'https://weleakinfo.to/'},
        {name: 'RaidForums', url: 'https://raidforums.com/'},
        {name: 'BreachForums', url: 'https://breachforums.is/'},
        {name: 'Leaked.Site', url: 'https://leaked.site/'},
        {name: 'GhostProject', url: 'https://ghostproject.fr/'},
        {name: 'IntelX Leaks', url: 'https://intelx.io/?s={QUERY}'},
        {name: 'Vigilante.pw', url: 'https://vigilante.pw/'},
        {name: 'Scylla.sh', url: 'https://scylla.sh/'},
        {name: 'LeakBase', url: 'https://leakbase.cc/'},
        {name: 'LeakPeek', url: 'https://leakpeek.com/'},
        {name: 'Leak-Lookup', url: 'https://leak-lookup.com/'},
        {name: 'Ashley Madison Leak', url: 'https://ashley.cynic.al/'},
        {name: 'Pastebin Dumps', url: 'https://psbdmp.ws/'},
        {name: 'WikiLeaks', url: 'https://wikileaks.org/'},
        {name: 'Cryptome', url: 'https://cryptome.org/'},
        {name: 'DDoSecrets', url: 'https://ddosecrets.com/'},
        {name: 'The Intercept', url: 'https://theintercept.com/'},
        {name: 'DocumentCloud', url: 'https://www.documentcloud.org/'},
        {name: 'MuckRock', url: 'https://www.muckrock.com/'},
        {name: 'OCCRP Aleph', url: 'https://aleph.occrp.org/'},
        {name: 'ICIJ Offshore Leaks', url: 'https://offshoreleaks.icij.org/'},
        {name: 'Panama Papers', url: 'https://panamapapers.icij.org/'},
        {name: 'Paradise Papers', url: 'https://paradisepapers.icij.org/'},
        {name: 'FinCEN Files', url: 'https://www.icij.org/investigations/fincen-files/'},
        {name: 'Pandora Papers', url: 'https://pandorapapers.icij.org/'},
        {name: 'Breach Directory', url: 'https://breachdirectory.org/'},
        {name: 'CyberNews Checker', url: 'https://cybernews.com/personal-data-leak-check/'},
        {name: 'Firefox Monitor', url: 'https://monitor.firefox.com/'},
        {name: 'Google Password Checkup', url: 'https://passwords.google.com/checkup/'}
    ],
    documents: [
        {name: 'Google Scholar', url: 'https://scholar.google.com/scholar?q={QUERY}'},
        {name: 'Google Books', url: 'https://books.google.com/books?q={QUERY}'},
        {name: 'Archive.org', url: 'https://archive.org/search.php?query={QUERY}'},
        {name: 'Scribd', url: 'https://www.scribd.com/search?query={QUERY}'},
        {name: 'SlideShare', url: 'https://www.slideshare.net/search/slideshow?q={QUERY}'},
        {name: 'Academia.edu', url: 'https://www.academia.edu/search?q={QUERY}'},
        {name: 'ResearchGate', url: 'https://www.researchgate.net/search?q={QUERY}'},
        {name: 'JSTOR', url: 'https://www.jstor.org/action/doBasicSearch?Query={QUERY}'},
        {name: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/?term={QUERY}'},
        {name: 'arXiv', url: 'https://arxiv.org/search/?query={QUERY}&searchtype=all'},
        {name: 'SSRN', url: 'https://papers.ssrn.com/sol3/results.cfm?npage=1&txtKey_Words={QUERY}'},
        {name: 'IEEE Xplore', url: 'https://ieeexplore.ieee.org/search/searchresult.jsp?queryText={QUERY}'},
        {name: 'ACM Digital Library', url: 'https://dl.acm.org/action/doSearch?AllField={QUERY}'},
        {name: 'ScienceDirect', url: 'https://www.sciencedirect.com/search?qs={QUERY}'},
        {name: 'SpringerLink', url: 'https://link.springer.com/search?query={QUERY}'},
        {name: 'Wiley Online', url: 'https://onlinelibrary.wiley.com/action/doSearch?AllField={QUERY}'},
        {name: 'Taylor & Francis', url: 'https://www.tandfonline.com/action/doSearch?AllField={QUERY}'},
        {name: 'SAGE Publications', url: 'https://journals.sagepub.com/action/doSearch?AllField={QUERY}'},
        {name: 'DocDroid', url: 'https://www.docdroid.net/search?q={QUERY}'},
        {name: 'Issuu', url: 'https://issuu.com/search?q={QUERY}'},
        {name: 'Patents Google', url: 'https://patents.google.com/?q={QUERY}'},
        {name: 'USPTO', url: 'https://www.uspto.gov/patents-application-process/search-patents'},
        {name: 'Espacenet', url: 'https://worldwide.espacenet.com/searchResults?submitted=true&locale=en_EP&DB=EPODOC&ST=quick&query={QUERY}'},
        {name: 'FreePatentsOnline', url: 'https://www.freepatentsonline.com/search.html?q={QUERY}'},
        {name: 'DocumentCloud', url: 'https://www.documentcloud.org/public/search/{QUERY}'},
        {name: 'MuckRock', url: 'https://www.muckrock.com/foi/?q={QUERY}'},
        {name: 'WikiLeaks', url: 'https://www.wikileaks.org/search?query={QUERY}'},
        {name: 'ICIJ', url: 'https://www.icij.org/search/?q={QUERY}'}
    ],
    phishing: [
        {name: 'PhishTank', url: 'https://phishtank.org/'},
        {name: 'OpenPhish', url: 'https://openphish.com/'},
        {name: 'PhishStats', url: 'https://phishstats.info/'},
        {name: 'URLVoid', url: 'https://www.urlvoid.com/scan/{QUERY}/'},
        {name: 'VirusTotal URL', url: 'https://www.virustotal.com/gui/url/{QUERY}/detection'},
        {name: 'Hybrid Analysis', url: 'https://www.hybrid-analysis.com/search?query={QUERY}'},
        {name: 'Joe Sandbox', url: 'https://www.joesandbox.com/'},
        {name: 'Cuckoo Sandbox', url: 'https://cuckoosandbox.org/'},
        {name: 'Any.run', url: 'https://app.any.run/'},
        {name: 'VMRay', url: 'https://www.vmray.com/'},
        {name: 'CAPE Sandbox', url: 'https://capesandbox.com/'},
        {name: 'Triage', url: 'https://tria.ge/'},
        {name: 'Intezer Analyze', url: 'https://analyze.intezer.com/'},
        {name: 'MalwareBazaar', url: 'https://bazaar.abuse.ch/browse/'},
        {name: 'URLhaus', url: 'https://urlhaus.abuse.ch/browse/'},
        {name: 'ThreatFox', url: 'https://threatfox.abuse.ch/'},
        {name: 'Maltiverse', url: 'https://www.maltiverse.com/search'},
        {name: 'Pulsedive', url: 'https://pulsedive.com/'},
        {name: 'ThreatCrowd', url: 'https://www.threatcrowd.org/'},
        {name: 'AlienVault OTX', url: 'https://otx.alienvault.com/'},
        {name: 'IBM X-Force Exchange', url: 'https://exchange.xforce.ibmcloud.com/'},
        {name: 'Cisco Talos', url: 'https://talosintelligence.com/'},
        {name: 'CheckPhish', url: 'https://checkphish.ai/'},
        {name: 'IsItPhishing', url: 'https://isitphishing.org/'},
        {name: 'PhishCheck', url: 'https://phishcheck.me/'},
        {name: 'Phish.Report', url: 'https://phish.report/'},
        {name: 'Scam Detector', url: 'https://www.scam-detector.com/'},
        {name: 'ScamAdviser', url: 'https://www.scamadviser.com/'},
        {name: 'Norton Safe Web', url: 'https://safeweb.norton.com/'},
        {name: 'McAfee SiteAdvisor', url: 'https://www.siteadvisor.com/'},
        {name: 'Google Transparency Report', url: 'https://transparencyreport.google.com/safe-browsing/search'},
        {name: 'Sucuri SiteCheck', url: 'https://sitecheck.sucuri.net/'},
        {name: 'Quttera', url: 'https://quttera.com/'},
        {name: 'Web Inspector', url: 'https://webinspector.com/'},
        {name: 'SecurityHeaders', url: 'https://securityheaders.com/'},
        {name: 'SSL Labs', url: 'https://www.ssllabs.com/ssltest/'},
        {name: 'Why No HTTPS', url: 'https://whynohttps.com/'},
        {name: 'WHOIS', url: 'https://www.whois.com/whois/{QUERY}'},
        {name: 'DomainTools', url: 'https://whois.domaintools.com/{QUERY}'},
        {name: 'DNS Dumpster', url: 'https://dnsdumpster.com/'},
        {name: 'MX Toolbox', url: 'https://mxtoolbox.com/'},
        {name: 'Email Header Analyzer', url: 'https://mxtoolbox.com/EmailHeaders.aspx'},
        {name: 'SPF Record Check', url: 'https://mxtoolbox.com/spf.aspx'},
        {name: 'DMARC Check', url: 'https://mxtoolbox.com/dmarc.aspx'}
    ],
    'threat-hunting': [
        {name: 'MITRE ATT&CK', url: 'https://attack.mitre.org/'},
        {name: 'VirusTotal', url: 'https://www.virustotal.com/gui/search/{QUERY}'},
        {name: 'AlienVault OTX', url: 'https://otx.alienvault.com/browse/global/indicators?q={QUERY}'},
        {name: 'ThreatMiner', url: 'https://www.threatminer.org/'},
        {name: 'Hybrid Analysis', url: 'https://www.hybrid-analysis.com/search?query={QUERY}'},
        {name: 'Malware Bazaar', url: 'https://bazaar.abuse.ch/browse/'},
        {name: 'URLhaus', url: 'https://urlhaus.abuse.ch/browse/'},
        {name: 'ThreatFox', url: 'https://threatfox.abuse.ch/'},
        {name: 'Feodo Tracker', url: 'https://feodotracker.abuse.ch/'},
        {name: 'SSL Blacklist', url: 'https://sslbl.abuse.ch/'},
        {name: 'Pulsedive', url: 'https://pulsedive.com/'},
        {name: 'GreyNoise', url: 'https://viz.greynoise.io/'},
        {name: 'Shodan', url: 'https://www.shodan.io/search?query={QUERY}'},
        {name: 'Censys', url: 'https://search.censys.io/search?resource=hosts&q={QUERY}'},
        {name: 'CIRCL CVE Search', url: 'https://cve.circl.lu/search/{QUERY}'}
    ],
    hashes: [
        {name: 'VirusTotal Hash', url: 'https://www.virustotal.com/gui/file/{QUERY}'},
        {name: 'Hybrid Analysis Hash', url: 'https://www.hybrid-analysis.com/search?query={QUERY}'},
        {name: 'MalwareBazaar Hash', url: 'https://bazaar.abuse.ch/browse.php?search={QUERY}'}
    ],
    sandbox: [
        {name: 'Any.run', url: 'https://app.any.run/'},
        {name: 'Joe Sandbox', url: 'https://www.joesandbox.com/'},
        {name: 'Cuckoo Sandbox', url: 'https://cuckoosandbox.org/'},
        {name: 'VMRay', url: 'https://www.vmray.com/'},
        {name: 'CAPE', url: 'https://capesandbox.com/'},
        {name: 'Triage', url: 'https://tria.ge/'},
        {name: 'Intezer', url: 'https://analyze.intezer.com/'},
        {name: 'Hatching Triage', url: 'https://tria.ge/'}
    ],
    'osint-frameworks': [
        {name: 'OSINT Framework', url: 'https://osintframework.com/'},
        {name: 'IntelTechniques', url: 'https://inteltechniques.com/tools/'},
        {name: 'OSINT Combine', url: 'https://www.osintcombine.com/tools'},
        {name: 'Maltego', url: 'https://www.maltego.com/'},
        {name: 'SpiderFoot', url: 'https://www.spiderfoot.net/'},
        {name: 'Recon-ng', url: 'https://github.com/lanmaster53/recon-ng'},
        {name: 'theHarvester', url: 'https://github.com/laramies/theHarvester'},
        {name: 'Sn0int', url: 'https://github.com/kpcyrd/sn0int'},
        {name: 'Amass', url: 'https://github.com/OWASP/Amass'},
        {name: 'Photon', url: 'https://github.com/s0md3v/Photon'},
        {name: 'GHunt', url: 'https://github.com/mxrch/GHunt'},
        {name: 'Sherlock', url: 'https://github.com/sherlock-project/sherlock'},
        {name: 'Maigret', url: 'https://github.com/soxoj/maigret'},
        {name: 'Holehe', url: 'https://github.com/megadose/holehe'},
        {name: 'WhatsMyName', url: 'https://whatsmyname.app/'},
        {name: 'UserRecon', url: 'https://github.com/issamelferkh/userrecon'},
        {name: 'OSINT-SPY', url: 'https://github.com/SharadKumar97/OSINT-SPY'},
        {name: 'Datasploit', url: 'https://github.com/DataSploit/datasploit'},
        {name: 'Twint', url: 'https://github.com/twintproject/twint'},
        {name: 'Tinfoleak', url: 'https://github.com/vaguileradiaz/tinfoleak'},
        {name: 'InstaLooter', url: 'https://github.com/althonos/InstaLooter'},
        {name: 'Instagram-Scraper', url: 'https://github.com/arc298/instagram-scraper'},
        {name: 'LinkedInt', url: 'https://github.com/vysecurity/LinkedInt'},
        {name: 'CrossLinked', url: 'https://github.com/m8r0wn/CrossLinked'},
        {name: 'ScrapedIn', url: 'https://github.com/dchrastil/ScrapedIn'},
        {name: 'GitDorker', url: 'https://github.com/obheda12/GitDorker'},
        {name: 'TruffleHog', url: 'https://github.com/trufflesecurity/trufflehog'},
        {name: 'GitLeaks', url: 'https://github.com/zricethezav/gitleaks'},
        {name: 'Gitrob', url: 'https://github.com/michenriksen/gitrob'},
        {name: 'Creepy', url: 'https://github.com/ilektrojohn/creepy'},
        {name: 'GeoSocial Footprint', url: 'http://geosocialfootprint.com/'},
        {name: 'Echosec', url: 'https://www.echosec.net/'},
        {name: 'EagleEye', url: 'https://github.com/ThoughtfulDev/EagleEye'},
        {name: 'FaceSearch', url: 'https://github.com/Greenwolf/social_mapper'},
        {name: 'Social Mapper', url: 'https://github.com/Greenwolf/social_mapper'},
        {name: 'Skiptracer', url: 'https://github.com/xillwillx/skiptracer'},
        {name: 'LittleBrother', url: 'https://github.com/Lulz3xploit/LittleBrother'},
        {name: 'Mr. Holmes', url: 'https://github.com/Lucksi/Mr.Holmes'},
        {name: 'Blackbird', url: 'https://github.com/p1ngul1n0/blackbird'}
    ],
    photos: [
        {name: 'Google Images', url: 'https://images.google.com/searchbyimage?image_url={QUERY}'},
        {name: 'TinEye', url: 'https://tineye.com/search?url={QUERY}'},
        {name: 'Yandex Images', url: 'https://yandex.com/images/search?rpt=imageview&url={QUERY}'},
        {name: 'Bing Visual Search', url: 'https://www.bing.com/visualsearch'},
        {name: 'Baidu Images', url: 'https://image.baidu.com/'},
        {name: 'Sogou Images', url: 'https://pic.sogou.com/'},
        {name: 'Flickr', url: 'https://www.flickr.com/search/?text={QUERY}'},
        {name: 'Pinterest', url: 'https://www.pinterest.com/search/pins/?q={QUERY}'},
        {name: 'Unsplash', url: 'https://unsplash.com/s/photos/{QUERY}'},
        {name: 'Pexels', url: 'https://www.pexels.com/search/{QUERY}/'},
        {name: 'Pixabay', url: 'https://pixabay.com/images/search/{QUERY}/'},
        {name: 'Getty Images', url: 'https://www.gettyimages.com/photos/{QUERY}'},
        {name: 'Shutterstock', url: 'https://www.shutterstock.com/search/{QUERY}'},
        {name: '500px', url: 'https://500px.com/search?q={QUERY}'},
        {name: 'DeviantArt', url: 'https://www.deviantart.com/search?q={QUERY}'},
        {name: 'Imgur', url: 'https://imgur.com/search?q={QUERY}'},
        {name: 'Reddit Images', url: 'https://www.reddit.com/search/?q={QUERY}&type=image'},
        {name: 'Tumblr', url: 'https://www.tumblr.com/search/{QUERY}'},
        {name: 'WeHeartIt', url: 'https://weheartit.com/search/entries?q={QUERY}'},
        {name: 'Photobucket', url: 'https://photobucket.com/search?q={QUERY}'},
        {name: 'SmugMug', url: 'https://www.smugmug.com/search/?q={QUERY}'},
        {name: 'ImageShack', url: 'https://imageshack.com/discover?q={QUERY}'},
        {name: 'PostImage', url: 'https://postimages.org/'},
        {name: 'ImgBB', url: 'https://imgbb.com/'},
        {name: 'FreeImage', url: 'https://freeimage.host/'},
        {name: 'ImageVenue', url: 'https://imagevenue.com/'},
        {name: 'PicPaste', url: 'https://picpaste.com/'},
        {name: 'AnonIMG', url: 'https://anonimg.com/'},
        {name: 'ImageBan', url: 'https://imageban.ru/'},
        {name: 'ImageTwist', url: 'https://imagetwist.com/'},
        {name: 'PimpAndHost', url: 'https://pimpandhost.com/'},
        {name: 'Forensically', url: 'https://29a.ch/photo-forensics/'},
        {name: 'FotoForensics', url: 'https://fotoforensics.com/'},
        {name: 'Jeffrey\'s Exif Viewer', url: 'http://exif.regex.info/exif.cgi'},
        {name: 'Exif.co', url: 'https://exif.co/'},
        {name: 'Pic2Map', url: 'https://www.pic2map.com/'},
        {name: 'GeoImgr', url: 'https://www.geoimgr.com/'},
        {name: 'Verexif', url: 'https://www.verexif.com/'},
        {name: 'StolenCameraFinder', url: 'https://www.stolencamerafinder.com/'}
    ],
    faces: [
        {name: 'PimEyes', url: 'https://pimeyes.com/en'},
        {name: 'FaceCheck.ID', url: 'https://facecheck.id/'},
        {name: 'Search4faces', url: 'https://search4faces.com/'},
        {name: 'FindFace', url: 'https://findface.pro/'},
        {name: 'Betaface', url: 'https://www.betaface.com/demo.html'},
        {name: 'PicTriev', url: 'http://www.pictriev.com/'},
        {name: 'FaceFirst', url: 'https://www.facefirst.com/'},
        {name: 'NtechLab', url: 'https://ntechlab.com/'},
        {name: 'Trueface', url: 'https://www.trueface.ai/'},
        {name: 'Face++', url: 'https://www.faceplusplus.com/'},
        {name: 'Kairos', url: 'https://www.kairos.com/'},
        {name: 'SkyBiometry', url: 'https://skybiometry.com/'},
        {name: 'Amazon Rekognition', url: 'https://aws.amazon.com/rekognition/'},
        {name: 'Microsoft Azure Face', url: 'https://azure.microsoft.com/en-us/services/cognitive-services/face/'},
        {name: 'IBM Watson Visual', url: 'https://www.ibm.com/watson/services/visual-recognition/'},
        {name: 'Clarifai', url: 'https://www.clarifai.com/'},
        {name: 'Google Vision AI', url: 'https://cloud.google.com/vision'}
    ],
    geolocation: [
        {name: 'What3Words', url: 'https://what3words.com/'},
        {name: 'GeoGuessr', url: 'https://www.geoguessr.com/'},
        {name: 'SunCalc', url: 'https://www.suncalc.org/'},
        {name: 'ShadowCalculator', url: 'https://shadowcalculator.eu/'},
        {name: 'TimeAndDate', url: 'https://www.timeanddate.com/'}
    ]
};

// Settings Modal Functions
function openSettings() {
    console.log('Opening settings modal...');
    const modal = document.getElementById('settings-modal');
    if (modal) {
        modal.classList.add('active');
        loadEnginesList();
        console.log('Settings modal opened successfully');
    } else {
        console.error('Settings modal not found!');
    }
}

function closeSettings() {
    const modal = document.getElementById('settings-modal');
    modal.classList.remove('active');
}


// Load all engines in the settings
function loadEnginesList() {
    console.log('Loading engines list...');
    const container = document.getElementById('engines-list');
    const categoryFilter = document.getElementById('category-filter')?.value || '';
    const searchFilter = document.getElementById('engine-search')?.value?.toLowerCase() || '';
    
    if (!container) {
        console.error('engines-list container not found!');
        return;
    }
    
    let html = '';
    
    for (const [category, engines] of Object.entries(builtInEngines)) {
        if (categoryFilter && category !== categoryFilter) continue;
        
        // Get custom engines for this category
        const customEnginesForCategory = customEngines[category] || [];
        const editedEnginesForCategory = editedEngines[category] || {};
        const hiddenEnginesForCategory = hiddenEngines[category] || [];
        
        // Combine built-in and custom engines
        let allEngines = [];
        
        // Add built-in engines
        engines.forEach((engine, index) => {
            const engineId = `${category}-builtin-${index}`;
            const isHidden = hiddenEnginesForCategory.includes(engineId);
            const editedVersion = editedEnginesForCategory[engineId];
            
            allEngines.push({
                ...engine,
                name: editedVersion?.name || engine.name,
                url: editedVersion?.url || engine.url,
                type: 'builtin',
                id: engineId,
                hidden: isHidden,
                edited: !!editedVersion
            });
        });
        
        // Add custom engines
        customEnginesForCategory.forEach((engine, index) => {
            const engineId = `${category}-custom-${index}`;
            const isHidden = hiddenEnginesForCategory.includes(engineId);
            
            allEngines.push({
                ...engine,
                type: 'custom',
                id: engineId,
                hidden: isHidden,
                edited: false
            });
        });
        
        // Filter by search term
        if (searchFilter) {
            allEngines = allEngines.filter(engine => 
                engine.name.toLowerCase().includes(searchFilter) ||
                engine.url.toLowerCase().includes(searchFilter)
            );
        }
        
        if (allEngines.length === 0) continue;
        
        html += `
            <div class="engine-category">
                <div class="engine-category-header">${category}</div>
                ${allEngines.map(engine => `
                    <div class="engine-card ${engine.hidden ? 'hidden' : ''}" data-engine-id="${engine.id}">
                        <div class="engine-card-info">
                            <div class="engine-card-name">
                                ${engine.name}
                                <span class="engine-card-type ${engine.type}">${engine.type}</span>
                                ${engine.edited ? '<span class="engine-card-type">edited</span>' : ''}
                            </div>
                            <div class="engine-card-url">${engine.url}</div>
                        </div>
                        <div class="engine-card-actions">
                            <button class="engine-action-btn edit-btn" onclick="editEngine('${engine.id}', '${category}', '${engine.type}')">
                                <i class="fas fa-edit"></i> Edit
                            </button>
                            ${engine.hidden ? 
                                `<button class="engine-action-btn restore-btn" onclick="restoreEngine('${engine.id}', '${category}')">
                                    <i class="fas fa-eye"></i> Restore
                                </button>` :
                                `<button class="engine-action-btn hide-btn" onclick="hideEngine('${engine.id}', '${category}')">
                                    <i class="fas fa-eye-slash"></i> Hide
                                </button>`
                            }
                            ${engine.type === 'custom' ? 
                                `<button class="engine-action-btn delete-btn" onclick="deleteCustomEngine('${engine.id}', '${category}')">
                                    <i class="fas fa-trash"></i> Delete
                                </button>` : ''
                            }
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }
    
    container.innerHTML = html || '<p style="text-align: center; color: #666;">No engines found</p>';
}

// Load hidden engines
function loadHiddenEngines() {
    const container = document.getElementById('hidden-engines-list');
    let html = '';
    
    for (const [category, hiddenList] of Object.entries(hiddenEngines)) {
        if (!hiddenList || hiddenList.length === 0) continue;
        
        html += `<div class="engine-category">
            <div class="engine-category-header">${category}</div>`;
        
        hiddenList.forEach(engineId => {
            const [cat, type, index] = engineId.split('-');
            let engine;
            
            if (type === 'builtin') {
                const editedVersion = editedEngines[category]?.[engineId];
                const originalEngine = builtInEngines[category][parseInt(index)];
                engine = {
                    name: editedVersion?.name || originalEngine.name,
                    url: editedVersion?.url || originalEngine.url,
                    type: 'builtin'
                };
            } else {
                engine = customEngines[category][parseInt(index)];
                engine.type = 'custom';
            }
            
            if (engine) {
                html += `
                    <div class="engine-card" data-engine-id="${engineId}">
                        <div class="engine-card-info">
                            <div class="engine-card-name">
                                ${engine.name}
                                <span class="engine-card-type ${engine.type}">${engine.type}</span>
                            </div>
                            <div class="engine-card-url">${engine.url}</div>
                        </div>
                        <div class="engine-card-actions">
                            <button class="engine-action-btn restore-btn" onclick="restoreEngine('${engineId}', '${category}')">
                                <i class="fas fa-eye"></i> Restore
                            </button>
                        </div>
                    </div>
                `;
            }
        });
        
        html += '</div>';
    }
    
    container.innerHTML = html || '<p style="text-align: center; color: #666;">No hidden engines</p>';
}

// Filter engines by category
function filterEnginesByCategory() {
    loadEnginesList();
}

// Search engines in settings
function searchEnginesInSettings() {
    loadEnginesList();
}

// Hide engine
function hideEngine(engineId, category) {
    if (!hiddenEngines[category]) {
        hiddenEngines[category] = [];
    }
    
    if (!hiddenEngines[category].includes(engineId)) {
        hiddenEngines[category].push(engineId);
        localStorage.setItem('hiddenEngines', JSON.stringify(hiddenEngines));
        loadEnginesList();
        showSuccess(`Engine hidden successfully`);
    }
}

// Restore engine
function restoreEngine(engineId, category) {
    if (hiddenEngines[category]) {
        const index = hiddenEngines[category].indexOf(engineId);
        if (index > -1) {
            hiddenEngines[category].splice(index, 1);
            if (hiddenEngines[category].length === 0) {
                delete hiddenEngines[category];
            }
            localStorage.setItem('hiddenEngines', JSON.stringify(hiddenEngines));
            
            // Reload appropriate view
            const activeTab = document.querySelector('.settings-tab.active');
            if (activeTab && activeTab.getAttribute('data-settings-tab') === 'hidden-engines') {
                loadHiddenEngines();
            } else {
                loadEnginesList();
            }
            
            showSuccess(`Engine restored successfully`);
        }
    }
}

// Edit engine
function editEngine(engineId, category, type) {
    const [cat, engineType, index] = engineId.split('-');
    let engine;
    
    if (type === 'builtin') {
        const editedVersion = editedEngines[category]?.[engineId];
        const originalEngine = builtInEngines[category][parseInt(index)];
        engine = {
            name: editedVersion?.name || originalEngine.name,
            url: editedVersion?.url || originalEngine.url
        };
    } else {
        engine = customEngines[category][parseInt(index)];
    }
    
    if (engine) {
        currentEditingEngine = { id: engineId, category, type };
        document.getElementById('edit-engine-name').value = engine.name;
        document.getElementById('edit-engine-url').value = engine.url;
        document.getElementById('edit-engine-modal').classList.add('active');
    }
}

// Close edit modal
function closeEditModal() {
    document.getElementById('edit-engine-modal').classList.remove('active');
    currentEditingEngine = null;
}

// Save engine changes
function saveEngineChanges() {
    if (!currentEditingEngine) return;
    
    const newName = document.getElementById('edit-engine-name').value.trim();
    const newUrl = document.getElementById('edit-engine-url').value.trim();
    
    if (!newName || !newUrl) {
        showError('Please enter both name and URL');
        return;
    }
    
    if (!newUrl.includes('{QUERY}')) {
        showError('URL must contain {QUERY} placeholder');
        return;
    }
    
    const { id, category, type } = currentEditingEngine;
    
    if (type === 'builtin') {
        // Save edited version for built-in engines
        if (!editedEngines[category]) {
            editedEngines[category] = {};
        }
        editedEngines[category][id] = { name: newName, url: newUrl };
        localStorage.setItem('editedEngines', JSON.stringify(editedEngines));
    } else {
        // Update custom engine directly
        const [cat, engineType, index] = id.split('-');
        if (customEngines[category] && customEngines[category][parseInt(index)]) {
            customEngines[category][parseInt(index)] = { name: newName, url: newUrl };
            localStorage.setItem('customSearchEngines', JSON.stringify(customEngines));
        }
    }
    
    closeEditModal();
    loadEnginesList();
    showSuccess('Engine updated successfully');
}

// Delete custom engine
function deleteCustomEngine(engineId, category) {
    const [cat, type, index] = engineId.split('-');
    
    if (customEngines[category] && customEngines[category][parseInt(index)]) {
        customEngines[category].splice(parseInt(index), 1);
        
        if (customEngines[category].length === 0) {
            delete customEngines[category];
        }
        
        localStorage.setItem('customSearchEngines', JSON.stringify(customEngines));
        
        // Also remove from hidden list if it was hidden
        if (hiddenEngines[category]) {
            const hiddenIndex = hiddenEngines[category].indexOf(engineId);
            if (hiddenIndex > -1) {
                hiddenEngines[category].splice(hiddenIndex, 1);
                if (hiddenEngines[category].length === 0) {
                    delete hiddenEngines[category];
                }
                localStorage.setItem('hiddenEngines', JSON.stringify(hiddenEngines));
            }
        }
        
        loadEnginesList();
        showSuccess('Custom engine deleted successfully');
    }
}

// Modified getCustomEngineSearches to respect hidden engines
function getCustomEngineSearches(section, query) {
    const searches = [];
    const engines = customEngines[section] || [];
    const hiddenList = hiddenEngines[section] || [];
    const editedList = editedEngines[section] || {};
    
    // Add custom engines that are not hidden
    engines.forEach((engine, index) => {
        const engineId = `${section}-custom-${index}`;
        if (!hiddenList.includes(engineId)) {
            const url = engine.url.replace('{QUERY}', encodeURIComponent(query));
            searches.push(() => window.open(url, '_blank'));
        }
    });
    
    return searches;
}

// Modified search functions to respect hidden and edited engines
function getBuiltInEngineSearches(section, query) {
    const searches = [];
    const engines = builtInEngines[section] || [];
    const hiddenList = hiddenEngines[section] || [];
    const editedList = editedEngines[section] || {};
    
    engines.forEach((engine, index) => {
        const engineId = `${section}-builtin-${index}`;
        if (!hiddenList.includes(engineId)) {
            const editedVersion = editedList[engineId];
            const finalUrl = (editedVersion?.url || engine.url).replace('{QUERY}', encodeURIComponent(query));
            searches.push(() => window.open(finalUrl, '_blank'));
        }
    });
    
    return searches;
}

// Helper functions
function showResults(data) {
    const resultsSection = document.getElementById('results-section');
    const resultsContainer = document.getElementById('results');
    
    resultsSection.style.display = 'block';
    resultsContainer.innerHTML = `
        <div class="result-item">
            <h4>Search Results</h4>
            <p>${JSON.stringify(data, null, 2)}</p>
        </div>
    `;
}

function showError(message) {
    const resultsSection = document.getElementById('results-section');
    const resultsContainer = document.getElementById('results');
    
    resultsSection.style.display = 'block';
    resultsContainer.innerHTML = `
        <div class="error-message">
            <i class="fas fa-exclamation-circle"></i> ${message}
        </div>
    `;
}

function showSuccess(message) {
    const resultsSection = document.getElementById('results-section');
    const resultsContainer = document.getElementById('results');
    
    resultsSection.style.display = 'block';
    resultsContainer.innerHTML = `
        <div class="success-message">
            <i class="fas fa-check-circle"></i> ${message}
        </div>
    `;
}