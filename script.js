// VibeCheck - Aesthetic Analyzer
// Rate my vibe with AI-powered analysis (simulated)

// Vibe Categories with keywords and attributes
const VIBE_CATEGORIES = {
    cozy: {
        name: 'Cozy Core',
        emoji: '🕯️',
        keywords: ['sweater', 'blanket', 'candle', 'warm', 'soft', 'couch', 'tea', 'coffee', 'book', 'fireplace', 'hygge', 'comfy', 'pillow', 'knit', 'autumn', 'fall'],
        roast: "You're basically a human burrito. But make it fashion.",
        toast: "Your vibe is giving main character in a cottage romance novel. We love to see it."
    },
    edgy: {
        name: 'Alt/Edgy',
        emoji: '⛓️',
        keywords: ['black', 'leather', 'chain', 'dark', 'goth', 'punk', 'metal', 'boots', 'ripped', 'tattoo', 'grunge', 'alternative', 'skull', 'spike', 'doc martens', 'combat'],
        roast: "Trying so hard to look like you don't care... and it's working. Respect.",
        toast: "The main character energy is immaculate. You'd survive any dystopian YA novel."
    },
    minimal: {
        name: 'Clean/Minimal',
        emoji: '⚪',
        keywords: ['white', 'clean', 'simple', 'neutral', 'beige', 'organized', 'scandi', 'modern', 'basic', 'essentials', 'capsule', 'monochrome', 'aesthetic', 'tidy', 'zen'],
        roast: "Your vibe is so clean I can see my existential crisis in it.",
        toast: "The organization? The aesthetic? Chef's kiss. Marie Kondo would be proud."
    },
    maximal: {
        name: 'Maximalist',
        emoji: '🌈',
        keywords: ['colorful', 'pattern', 'clutter', 'collection', 'eclectic', 'bold', 'bright', 'mix', 'layer', 'print', 'vintage', 'funky', 'chaos', 'more', 'extra', 'loud'],
        roast: "Your vibe said 'more is more' and honestly? We respect the commitment.",
        toast: "Every corner tells a story and we're here for the whole novel. Icon behavior."
    },
    y2k: {
        name: 'Y2K Baddie',
        emoji: '💿',
        keywords: ['butterfly', 'pink', 'glitter', 'low rise', 'cargo', 'baby tee', 'frosted', 'lip gloss', 'flip phone', 'digital', 'cyber', 'futuristic', 'rhinestone', 'velour', 'juicy', '2000s'],
        roast: "Living like it's 2003 and your Limewire just finished downloading. Iconic.",
        toast: "Paris Hilton wishes. The Y2K revival looks SO good on you, bestie."
    },
    cottagecore: {
        name: 'Cottagecore',
        emoji: '🌸',
        keywords: ['floral', 'dress', 'picnic', 'basket', 'baking', 'garden', 'nature', 'pastoral', 'vintage', 'lace', 'meadow', 'strawberry', 'farm', 'rustic', 'fairytale', 'whimsical'],
        roast: "You're one sourdough starter away from moving to the countryside. We get it.",
        toast: "Like a Renaissance painting but make it modern. Absolutely ethereal."
    },
    'dark-academia': {
        name: 'Dark Academia',
        emoji: '📚',
        keywords: ['book', 'library', 'tweed', 'blazer', 'oxford', 'classic', 'literature', 'poetry', 'candle', 'study', 'university', 'vintage', 'typewriter', 'coffee', 'autumn', 'moody'],
        roast: "You definitely have strong opinions about the Oxford comma. (Correctly so.)",
        toast: "The aesthetic? Impeccable. The vibes? Literary. We'd read your memoir."
    },
    'soft-girl': {
        name: 'Soft Girl',
        emoji: '🎀',
        keywords: ['pink', 'pastel', 'butterfly', 'heart', 'cute', 'girly', 'skirt', 'cardigan', 'sweater', 'angel', 'cloud', 'dreamy', 'delicate', 'sweet', 'kawaii', 'bows'],
        roast: "So soft we might float away. The clouds are jealous.",
        toast: "Living in your own personal anime opening and we are OBSESSED."
    },
    indie: {
        name: 'Indie Kid',
        emoji: '🎨',
        keywords: ['vinyl', 'thrift', 'film', 'camera', 'art', 'skate', 'converse', 'band', 'music', 'festival', 'vintage', 'retro', 'unique', 'creative', 'artsy', ' Polaroid'],
        roast: "You probably discovered that band 'before they were cool.' We see you.",
        toast: "The curation? Immaculate. Your Spotify Wrapped is probably legendary."
    },
    clean: {
        name: 'Clean Girl',
        emoji: '✨',
        keywords: ['glow', 'skincare', 'slick', 'bun', 'gold', 'hoop', 'linen', 'fresh', 'natural', 'no makeup', 'glossy', 'healthy', 'wellness', 'matcha', 'yoga', 'serene'],
        roast: "So put-together we feel personally attacked. Teach us your ways.",
        toast: "The glow is blinding. You're giving 'I drink water and have my life together.'"
    }
};

// Roast and Toast pools for general use
const ROASTS = [
    "The vibe is giving 'I tried' and honestly? That's valid.",
    "Not everyone can be the main character, and that's okay. Someone has to be the quirky best friend.",
    "Your aesthetic said 'I woke up like this' but we know it took 45 minutes.",
    "The commitment to the bit? Respectable. The execution? Questionable.",
    "You're one Pinterest board away from either greatness or disaster. No in-between.",
    "The vibe is... unique. That's one word for it.",
    "We can tell you watched one TikTok and went ALL IN. Respect the dedication.",
    "Your aesthetic has the range of a dial-up internet connection. But we love that for you.",
    "Not quite 'that girl' but definitely 'a girl.' Progress!",
    "The vision was there. The execution was... also there. Existing."
];

const TOASTS = [
    "The aesthetic is so curated we need to sit down. Absolutely stunning.",
    "Main character energy is RADIATING from this. We're obsessed.",
    "Your vibe just paid off our student loans. That's how powerful it is.",
    "The Pinterest board of our dreams just came to life. Icon behavior.",
    "We would trust you with our Spotify playlist. That's how good this is.",
    "The serve is SO strong we're getting secondhand confidence.",
    "Your aesthetic just healed our inner child. Thank you for your service.",
    "This belongs in a museum. Or at least a very aesthetic Instagram feed.",
    "The vibes are immaculate. The energy is unmatched. We're taking notes.",
    "You understood the assignment AND the extra credit. Absolutely slayed."
];

// Vibe tags based on score ranges
const VIBE_TAGS = {
    low: ['Work in Progress', 'Evolving', 'Potential', 'Growing', 'Learning'],
    mid: ['Getting There', 'Solid', 'Steady', 'Consistent', 'Reliable'],
    high: ['Iconic', 'Trendsetter', 'Influencer', 'Goals', 'Slay'],
    perfect: ['Legendary', 'God Tier', 'Unmatched', 'Perfection', 'Main Character']
};

// DOM Elements
const starsContainer = document.getElementById('stars');
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');
const vibeInput = document.getElementById('vibeInput');
const uploadZone = document.getElementById('uploadZone');
const photoInput = document.getElementById('photoInput');
const photoPreview = document.getElementById('photoPreview');
const analyzeBtn = document.getElementById('analyzeBtn');
const inputSection = document.getElementById('inputSection');
const resultSection = document.getElementById('resultSection');
const vibeScore = document.getElementById('vibeScore');
const vibeCategory = document.getElementById('vibeCategory');
const categoryEmoji = document.getElementById('categoryEmoji');
const categoryName = document.getElementById('categoryName');
const vibeComment = document.querySelector('.comment-text');
const vibeTags = document.getElementById('vibeTags');
const shareBtn = document.getElementById('shareBtn');
const retryBtn = document.getElementById('retryBtn');
const toast = document.getElementById('toast');

// State
let currentPhoto = null;

// Initialize
function init() {
    createStars();
    setupEventListeners();
}

// Create animated stars background
function createStars() {
    for (let i = 0; i < 100; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = Math.random() * 3 + 's';
        star.style.opacity = Math.random() * 0.7 + 0.3;
        starsContainer.appendChild(star);
    }
}

// Setup event listeners
function setupEventListeners() {
    // Tab switching
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tab = btn.dataset.tab;
            switchTab(tab);
        });
    });

    // Upload zone
    uploadZone.addEventListener('click', () => photoInput.click());
    uploadZone.addEventListener('dragover', handleDragOver);
    uploadZone.addEventListener('dragleave', handleDragLeave);
    uploadZone.addEventListener('drop', handleDrop);
    photoInput.addEventListener('change', handlePhotoSelect);

    // Analyze button
    analyzeBtn.addEventListener('click', analyzeVibe);

    // Result actions
    shareBtn.addEventListener('click', shareVibe);
    retryBtn.addEventListener('click', resetForm);

    // Category items
    document.querySelectorAll('.category-item').forEach(item => {
        item.addEventListener('click', () => {
            const cat = item.dataset.cat;
            vibeInput.value = `Give me a ${cat} vibe check`;
            vibeInput.focus();
        });
    });
}

// Tab switching
function switchTab(tab) {
    tabBtns.forEach(btn => btn.classList.toggle('active', btn.dataset.tab === tab));
    tabContents.forEach(content => {
        content.classList.toggle('active', content.id === tab + 'Tab');
    });
}

// Drag and drop handlers
function handleDragOver(e) {
    e.preventDefault();
    uploadZone.classList.add('dragover');
}

function handleDragLeave(e) {
    e.preventDefault();
    uploadZone.classList.remove('dragover');
}

function handleDrop(e) {
    e.preventDefault();
    uploadZone.classList.remove('dragover');
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        handleFile(files[0]);
    }
}

function handlePhotoSelect(e) {
    const file = e.target.files[0];
    if (file) {
        handleFile(file);
    }
}

function handleFile(file) {
    if (!file.type.startsWith('image/')) {
        showToast('Please upload an image file 📷');
        return;
    }
    
    currentPhoto = file;
    const reader = new FileReader();
    reader.onload = (e) => {
        photoPreview.innerHTML = `<img src="${e.target.result}" alt="Preview">`;
        photoPreview.classList.add('active');
    };
    reader.readAsDataURL(file);
}

// Main analysis function
async function analyzeVibe() {
    const text = vibeInput.value.trim();
    
    if (!text && !currentPhoto) {
        showToast('Describe your vibe or upload a photo first! ✨');
        return;
    }

    // Show loading state
    analyzeBtn.disabled = true;
    analyzeBtn.querySelector('.btn-text').hidden = true;
    analyzeBtn.querySelector('.btn-loading').hidden = false;

    // Simulate analysis delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Perform analysis
    const result = performAnalysis(text);
    
    // Display results
    displayResults(result);

    // Reset button
    analyzeBtn.disabled = false;
    analyzeBtn.querySelector('.btn-text').hidden = false;
    analyzeBtn.querySelector('.btn-loading').hidden = true;
}

// Perform the actual vibe analysis
function performAnalysis(text) {
    const lowerText = text.toLowerCase();
    const words = lowerText.split(/\s+/);
    
    // Calculate category scores
    const scores = {};
    for (const [key, category] of Object.entries(VIBE_CATEGORIES)) {
        let score = 0;
        for (const keyword of category.keywords) {
            if (lowerText.includes(keyword)) {
                score += 1;
            }
        }
        // Normalize by keyword count
        scores[key] = score / category.keywords.length;
    }

    // Find best matching category
    let bestCategory = 'indie';
    let bestScore = 0;
    for (const [key, score] of Object.entries(scores)) {
        if (score > bestScore) {
            bestScore = score;
            bestCategory = key;
        }
    }

    // Calculate overall vibe score (0-100)
    // Based on: description length, keyword matches, randomness
    let vibeScore = Math.floor(Math.random() * 30) + 40; // Base 40-70
    
    // Bonus for longer descriptions
    if (words.length > 10) vibeScore += 10;
    if (words.length > 20) vibeScore += 10;
    
    // Bonus for category matches
    if (bestScore > 0.1) vibeScore += 15;
    if (bestScore > 0.2) vibeScore += 10;
    
    // Cap at 100
    vibeScore = Math.min(vibeScore, 100);
    
    // Determine if roast or toast
    const isToast = vibeScore >= 60;
    
    // Generate comment
    let comment;
    if (bestScore > 0.15) {
        // Use category-specific comment
        comment = isToast ? VIBE_CATEGORIES[bestCategory].toast : VIBE_CATEGORIES[bestCategory].roast;
    } else {
        // Use generic comment
        const pool = isToast ? TOASTS : ROASTS;
        comment = pool[Math.floor(Math.random() * pool.length)];
    }

    // Generate tags
    let tags;
    if (vibeScore < 50) tags = VIBE_TAGS.low;
    else if (vibeScore < 70) tags = VIBE_TAGS.mid;
    else if (vibeScore < 90) tags = VIBE_TAGS.high;
    else tags = VIBE_TAGS.perfect;
    
    // Shuffle and pick 3 tags
    const shuffled = [...tags].sort(() => 0.5 - Math.random());
    const selectedTags = shuffled.slice(0, 3);

    return {
        score: vibeScore,
        category: VIBE_CATEGORIES[bestCategory],
        comment: comment,
        tags: selectedTags,
        isToast: isToast
    };
}

// Display analysis results
function displayResults(result) {
    // Hide input, show results
    inputSection.hidden = true;
    resultSection.hidden = false;
    
    // Animate score
    animateScore(result.score);
    
    // Set category
    categoryEmoji.textContent = result.category.emoji;
    categoryName.textContent = result.category.name;
    
    // Set comment
    vibeComment.textContent = result.comment;
    
    // Set tags
    vibeTags.innerHTML = result.tags.map(tag => 
        `<span class="vibe-tag">${tag}</span>`
    ).join('');
    
    // Apply score styling
    vibeScore.className = 'vibe-score';
    if (result.score < 50) vibeScore.classList.add('score-low');
    else if (result.score < 70) vibeScore.classList.add('score-mid');
    else if (result.score < 90) vibeScore.classList.add('score-high');
    else vibeScore.classList.add('score-perfect');
    
    // Confetti for high scores
    if (result.score >= 80) {
        createConfetti();
    }
    
    // Scroll to results
    resultSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Animate the score counter
function animateScore(targetScore) {
    let current = 0;
    const duration = 1500;
    const increment = targetScore / (duration / 16);
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= targetScore) {
            current = targetScore;
            clearInterval(timer);
        }
        vibeScore.textContent = Math.floor(current);
    }, 16);
}

// Create confetti effect
function createConfetti() {
    const colors = ['#ff6b9d', '#a78bfa', '#22d3ee', '#fbbf24', '#c8f6e8'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
        document.body.appendChild(confetti);
        
        // Animate
        const duration = Math.random() * 2 + 2;
        confetti.animate([
            { transform: `translateY(0) rotate(0deg)`, opacity: 1 },
            { transform: `translateY(100vh) rotate(720deg)`, opacity: 0 }
        ], {
            duration: duration * 1000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        }).onfinish = () => confetti.remove();
    }
}

// Share vibe result
async function shareVibe() {
    const score = vibeScore.textContent;
    const category = categoryName.textContent;
    const text = `I got a ${score}/100 on VibeCheck! ${category} vibes ✨ Check yours at ${window.location.href}`;
    
    if (navigator.share) {
        try {
            await navigator.share({
                title: 'My VibeCheck Result',
                text: text,
                url: window.location.href
            });
        } catch (err) {
            copyToClipboard(text);
        }
    } else {
        copyToClipboard(text);
    }
}

// Copy to clipboard
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showToast('Copied to clipboard! Share the vibes ✨');
    }).catch(() => {
        showToast('Score: ' + text);
    });
}

// Reset form for another check
function resetForm() {
    vibeInput.value = '';
    currentPhoto = null;
    photoPreview.innerHTML = '';
    photoPreview.classList.remove('active');
    
    inputSection.hidden = false;
    resultSection.hidden = true;
    
    inputSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Show toast notification
function showToast(message) {
    toast.textContent = message;
    toast.hidden = false;
    
    setTimeout(() => {
        toast.hidden = true;
    }, 3000);
}

// Initialize on load
document.addEventListener('DOMContentLoaded', init);
