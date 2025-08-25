/**
 * Hero block implementation
 * Creates the hero banner with title, description, and action buttons
 */

export default function decorate(block) {
  // Get the content from the block
  const rows = [...block.children];
  
  // Clear the block to rebuild it
  block.innerHTML = '';
  
  // Create hero content container
  const heroContent = document.createElement('div');
  heroContent.className = 'hero-content';
  
  // Create title section
  const titleSection = document.createElement('div');
  titleSection.className = 'hero-title-section';
  
  const title = document.createElement('h1');
  title.innerHTML = 'Availability Speaks <span class="bold">Volumes</span>';
  titleSection.appendChild(title);
  
  // Create description section
  const descriptionSection = document.createElement('div');
  descriptionSection.className = 'hero-description';
  
  const subtitle = document.createElement('h2');
  subtitle.textContent = 'Epinephrine Injection, USP';
  descriptionSection.appendChild(subtitle);
  
  const packageLinks = document.createElement('div');
  packageLinks.className = 'package-links';
  
  const link1 = document.createElement('a');
  link1.href = '#';
  link1.textContent = '1 mg per 1 mL package insert';
  packageLinks.appendChild(link1);
  
  const link2 = document.createElement('a');
  link2.href = '#';
  link2.textContent = '30 mg per 30 mL package insert';
  packageLinks.appendChild(link2);
  
  descriptionSection.appendChild(packageLinks);
  
  // Create buttons section
  const buttonsSection = document.createElement('div');
  buttonsSection.className = 'hero-buttons';
  
  const primaryButton = document.createElement('a');
  primaryButton.href = '#contact';
  primaryButton.className = 'hero-btn-primary';
  primaryButton.textContent = 'Contact Sales';
  buttonsSection.appendChild(primaryButton);
  
  const secondaryButton = document.createElement('a');
  secondaryButton.href = '#order';
  secondaryButton.className = 'hero-btn-secondary';
  secondaryButton.innerHTML = `
    Order Now
    <span class="icon">
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M9 4.5L13.5 9L9 13.5M13.5 9H4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </span>
  `;
  buttonsSection.appendChild(secondaryButton);
  
  // Add all sections to hero content
  heroContent.appendChild(titleSection);
  heroContent.appendChild(descriptionSection);
  heroContent.appendChild(buttonsSection);
  
  // Create background element
  const background = document.createElement('div');
  background.className = 'hero-background';
  
  // Add everything to the block
  block.appendChild(background);
  block.appendChild(heroContent);
  
  // Add any interactive functionality
  initializeHeroInteractions(block);
}

/**
 * Initialize hero interactions and animations
 */
function initializeHeroInteractions(block) {
  const primaryButton = block.querySelector('.hero-btn-primary');
  const secondaryButton = block.querySelector('.hero-btn-secondary');
  
  // Add click tracking for analytics
  if (primaryButton) {
    primaryButton.addEventListener('click', (e) => {
      // Track contact sales button click
      if (window.dataLayer) {
        window.dataLayer.push({
          event: 'hero_cta_click',
          cta_type: 'contact_sales'
        });
      }
    });
  }
  
  if (secondaryButton) {
    secondaryButton.addEventListener('click', (e) => {
      // Track order now button click
      if (window.dataLayer) {
        window.dataLayer.push({
          event: 'hero_cta_click',
          cta_type: 'order_now'
        });
      }
    });
  }
}
