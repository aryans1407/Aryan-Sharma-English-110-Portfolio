const navButtons = document.querySelectorAll('.nav-btn');
const tocLinks = document.querySelectorAll('.toc-link');
const tabPanels = document.querySelectorAll('.tab-panel');
const bannerTitle = document.getElementById('bannerTitle');

function switchTab(targetId, newTitle) {
  // Update active menu button in sidebar
  navButtons.forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-target') === targetId);
  });

  // Switch visible content panel
  tabPanels.forEach((panel) => {
    panel.classList.toggle('active', panel.id === targetId);
  });

  // Update top banner title
  bannerTitle.textContent = newTitle;

  // Scroll smoothly to top of page
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Sidebar navigation clicks
navButtons.forEach((button) => {
  button.addEventListener('click', () => {
    switchTab(
      button.getAttribute('data-target'),
      button.getAttribute('data-title')
    );
  });
});

// Table of Contents row clicks on Welcome page
tocLinks.forEach((link) => {
  link.addEventListener('click', () => {
    switchTab(
      link.getAttribute('data-target'),
      link.getAttribute('data-title')
    );
  });
});

// Automatically keep parenthetical citations like (Author 12) together across all essays
function protectInTextCitations() {
  const paragraphs = document.querySelectorAll('.essay-content > p');
  const citationRegex = /(\([A-Z][A-Za-zÀ-ÖØ-öø-ÿ'’.\-,\s]+?\d+(?:–\d+|-\d+)?\)[.,;:!?]?)/g;

  paragraphs.forEach((p) => {
    if (p.querySelector('.cite')) return;
    p.innerHTML = p.innerHTML.replace(citationRegex, '<span class="cite">$1</span>');
  });
}

// Automatically calculate word count & reading time for every essay
function updateReadingStats() {
  const articles = document.querySelectorAll('.essay-content');

  articles.forEach((article) => {
    const metaBox = article.querySelector('.read-meta');
    if (!metaBox) return;

    // Count words across all body paragraphs and blockquotes (excluding header & Works Cited)
    const blocks = article.querySelectorAll(':scope > p, :scope > blockquote');
    let text = '';
    blocks.forEach((block) => {
      text += ' ' + block.textContent;
    });

    const words = text.trim().split(/\s+/).filter(Boolean);
    const wordCount = words.length;

    if (wordCount === 0) {
      metaBox.innerHTML = `<span class="meta-highlight">Draft coming soon</span>`;
      return;
    }

    const minutes = Math.max(1, Math.round(wordCount / 200));
    const minLabel = minutes === 1 ? '1 minute read' : `${minutes} minute read`;

    metaBox.innerHTML = `
      <span class="meta-highlight">${minLabel}</span>
      <span class="meta-dot">&bull;</span>
      <span>${wordCount.toLocaleString()} words</span>
    `;
  });
}

// Gracefully hide any placeholder figure if the image file hasn't been uploaded yet
document.querySelectorAll('.essay-figure img').forEach((img) => {
  img.addEventListener('error', () => {
    const figure = img.closest('.essay-figure');
    if (figure) figure.style.display = 'none';
  });
});

protectInTextCitations();
updateReadingStats();