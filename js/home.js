
// Simple javascript injection to handle the email link so it's not in plain text   
document.getElementById("contact-link").addEventListener("click", function(e) {
    e.preventDefault();

    const email = 'ringo';
    const domain = 'ringori.org'
    const subject = encodeURIComponent('General Inquiry / [Topic] Inquiry');
    const body = encodeURIComponent('Hello,\nI am reaching out in regards to [A Question or Concern / A Project / Resume Request / Other].\n\nDetails:\n[Please provide any applicable details here]\n\nThank you,\n[Your Name]\n[Your Contact Information]');

    window.location.href = `mailto:${email}@${domain}?subject=${subject}&body=${body}`;
});

