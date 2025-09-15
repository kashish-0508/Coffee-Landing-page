// Smooth page load effect
window.addEventListener("load", () => {
  document.body.classList.add("loaded");
});

// ReviewCarousel 
class ReviewCarousel {
  constructor(reviews) {
    this.reviews = reviews;
    this.current = 0;
    
    this.prevProfileEl = document.getElementById('prevProfile');
    this.centerProfileEl = document.getElementById('centerProfile');
    this.nextProfileEl = document.getElementById('nextProfile');
    this.customerNameEl = document.getElementById('customerName');
    this.customerReviewEl = document.getElementById('customerReview');

    // Bind functions to maintain context
    this.updateCarousel = this.updateCarousel.bind(this);
    this.showPrev = this.showPrev.bind(this);
    this.showNext = this.showNext.bind(this);
    this.handleKeydown = this.handleKeydown.bind(this);

    this.addEventListeners();
    this.updateCarousel();
  }

  updateCarousel() {
    const n = this.reviews.length;
    if (!this.prevProfileEl || !this.centerProfileEl || !this.nextProfileEl || !this.customerNameEl || !this.customerReviewEl) {
      console.warn('One or more carousel elements are missing.');
      return;
    }

    this.prevProfileEl.style.backgroundImage = `url('${this.reviews[(this.current - 1 + n) % n].image}')`;
    this.centerProfileEl.style.backgroundImage = `url('${this.reviews[this.current].image}')`;
    this.nextProfileEl.style.backgroundImage = `url('${this.reviews[(this.current + 1) % n].image}')`;

    this.customerNameEl.textContent = this.reviews[this.current].name;
    this.customerReviewEl.textContent = this.reviews[this.current].review;
  }

  showPrev() {
    this.current = (this.current - 1 + this.reviews.length) % this.reviews.length;
    this.updateCarousel();
  }

  showNext() {
    this.current = (this.current + 1) % this.reviews.length;
    this.updateCarousel();
  }

  handleKeydown(event) {
    const activeTag = document.activeElement.tagName;
    if (activeTag === 'INPUT' || activeTag === 'TEXTAREA') return; 

    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.showPrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.showNext();
    }
  }

  addEventListeners() {
    document.addEventListener('keydown', this.handleKeydown);
  }

  removeEventListeners() {
    document.removeEventListener('keydown', this.handleKeydown);
  }
}

// FAQ
class FAQAccordion {
  constructor() {
    this.faqItems = Array.from(document.querySelectorAll('.items'));
    this.handleClick = this.handleClick.bind(this);
    this.handleKeydown = this.handleKeydown.bind(this);

    this.attachEventListeners();
  }

  handleClick(e) {
    const clickedItem = e.currentTarget.parentElement;
    const alreadyActive = clickedItem.classList.contains('active');
    this.faqItems.forEach(item => item.classList.remove('active'));
    if (!alreadyActive) {
      clickedItem.classList.add('active');
    }
  }

  handleKeydown(e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      this.handleClick(e);
    }
  }

  attachEventListeners() {
    this.faqItems.forEach(item => {
      const question = item.querySelector('.question');
      if (!question) return;
      question.setAttribute('tabindex', '0');
      question.addEventListener('click', this.handleClick);
      question.addEventListener('keydown', this.handleKeydown);
    });
  }

  detachEventListeners() {
    this.faqItems.forEach(item => {
      const question = item.querySelector('.question');
      if (!question) return;
      question.removeEventListener('click', this.handleClick);
      question.removeEventListener('keydown', this.handleKeydown);
    });
  }
}

// Reviews data 
const reviews = [
  {
    image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308',
    name: 'Sarah Thompson',
    review: 'I\'ve tried many different types of coffee over the years, but this particular brand has truly captivated my senses. From the moment I opened the bag,'
  },
  {
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb',
    name: 'Adam Lee',
    review: 'The aroma of this coffee is simply irresistible. Every morning feels special when I brew this at home.'
  },
  {
    image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca',
    name: 'Jessica Williams',
    review: 'Smooth, rich flavor that never disappoints. I recommend it to anyone looking for a premium experience.'
  },
  {
    image: 'https://plus.unsplash.com/premium_photo-1675827055694-010aef2cf08f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bmF0dXJlfGVufDB8fDB8fHww',
    name: 'Michael Carter',
    review: 'Excellent taste and amazing freshness. It has become my go-to coffee every day!'
  },
  {
    image: 'https://plus.unsplash.com/premium_photo-1711434824963-ca894373272e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fG5hdHVyZXxlbnwwfHwwfHx8MA%3D%3D',
    name: 'Ava Martinez',
    review: 'As a coffee enthusiast, I\'m impressed by the quality and consistency. Absolutely love it.'
  }
];

// Initialize after DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
  window.reviewCarousel = new ReviewCarousel(reviews);
  window.faqAccordion = new FAQAccordion();
});
