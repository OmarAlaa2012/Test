document.addEventListener('DOMContentLoaded', () => {
  const continueButton = document.querySelector('.continue-button');
  
  if (continueButton) {
    continueButton.addEventListener('click', () => {
      // Add click animation
      continueButton.style.transform = 'scale(0.95)';
      setTimeout(() => {
        continueButton.style.transform = '';
      }, 150);
      
      // Navigate to the form page
      console.log('Continue button clicked - redirecting to verification form');

      // Get the base URL for the site
      const baseUrl = window.location.origin;
      
      setTimeout(() => {
        window.location.href = `${baseUrl}/form.html`;
      }, 200);
    });
  }
  
  // Add some interactive hover effects for the verification badges
  const badges = document.querySelectorAll('.verify-badge');
  badges.forEach(badge => {
    badge.addEventListener('mouseenter', () => {
      badge.style.transform = 'scale(1.05) rotate(5deg)';
      badge.style.transition = 'transform 0.3s ease';
    });
    
    badge.addEventListener('mouseleave', () => {
      badge.style.transform = 'scale(1) rotate(0deg)';
    });
  });
});
