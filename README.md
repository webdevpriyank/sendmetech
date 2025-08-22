# SendMe Technologies Website

A beautiful, responsive website for SendMe Technologies Private Limited built with modern web technologies.

## Features

- **Responsive Design**: Optimized for all devices (desktop, tablet, mobile)
- **Modern UI/UX**: Clean, professional design with gradient themes matching your brand
- **SEO Optimized**: Meta tags, structured data, and semantic HTML
- **Fast Loading**: Optimized images and efficient code
- **Accessibility**: WCAG compliant with proper contrast and keyboard navigation
- **Interactive Elements**: Smooth scrolling, animations, and hover effects
- **EmailJS Integration**: Contact forms send emails directly without backend server

## Technologies Used

- **HTML5**: Semantic markup
- **Tailwind CSS**: Utility-first CSS framework
- **JavaScript**: Interactive functionality
- **AOS Library**: Scroll animations
- **Font Awesome**: Icons
- **Google Fonts**: Inter font family
- **EmailJS**: Client-side email sending service

## Sections

1. **Hero Section**: Eye-catching introduction with call-to-action
2. **About Section**: Company overview with statistics
3. **Services Section**: Detailed service offerings
4. **SendMe Product**: Dedicated section for your delivery app
5. **Contact Section**: Contact form and business information
6. **Footer**: Additional links and company info

## Services Highlighted

- Software Development
- AI/ML Integration & Automation
- Infrastructure Service (Cloud)
- Mobile App Development
- Web Application Development
- ERP Solutions (Installation, Customization, Training)

## SendMe Product Features

- Odoo Backend Integration
- White-Label Available
- Real-Time Tracking
- Complete Business Solution

## Contact Information

- **Address**: 210, Anmol Building, Near GEB Office, Balitha, Vapi
- **Phone**: +91 8347985001 / +91 9925724547
- **Email**: info@sendmetech.com
- **Website**: https://sendmetech.com

## File Structure

```
sendmetech/
├── index.html              # Main website file
├── contact.html            # Dedicated contact page
├── styles.css              # Additional custom styles
├── README.md               # This file
├── emailjs-setup.md        # EmailJS configuration guide
├── js/
│   └── emailjs-config.js   # Reusable EmailJS configuration
├── notes.md                # Business requirements
└── images/
    ├── logo.png            # Company logo
    └── favicon.png         # Website favicon
```

## Setup Instructions

### 1. Local Development
- Open `index.html` in any modern web browser
- No build process required - uses CDN resources

### 2. EmailJS Configuration
1. Follow the detailed guide in `emailjs-setup.md`
2. Create EmailJS account and configure service
3. Update the configuration in both HTML files:
   - Replace `YOUR_PUBLIC_KEY` with your EmailJS public key
   - Replace `YOUR_SERVICE_ID` with your EmailJS service ID
   - Replace `YOUR_TEMPLATE_ID` with your EmailJS template ID

### 3. Web Hosting
- Upload all files to your web server
- Ensure images folder is accessible
- Update image paths if needed

### 4. Customization
- Colors: Modify the Tailwind config in the HTML head
- Content: Update text content directly in HTML
- Images: Replace with your own images (maintain aspect ratios)

## Contact Forms

The website includes two contact forms with EmailJS integration:

### Main Page Contact Form (index.html)
- Basic contact information
- Service selection
- Project details
- Real-time validation

### Detailed Contact Page (contact.html)
- Extended contact information
- Company details
- Budget and timeline selection
- Comprehensive project requirements

### Form Features
- **Client-side email sending**: No backend server required
- **Real-time validation**: Instant feedback on form fields
- **Loading states**: Visual feedback during submission
- **Success/error messages**: Clear status communication
- **Form reset**: Automatic form clearing on successful submission
- **Responsive design**: Works on all devices

## SEO Features

- Meta descriptions and keywords
- Open Graph tags for social sharing
- Twitter Card support
- Semantic HTML structure
- Alt tags for all images
- Proper heading hierarchy

## Performance Optimizations

- Optimized images from Unsplash
- CDN resources for faster loading
- Minimal custom CSS
- Efficient JavaScript
- Lazy loading for images

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Accessibility Features

- Keyboard navigation support
- Screen reader friendly
- High contrast mode support
- Reduced motion support
- Focus indicators
- Semantic HTML

## EmailJS Integration Details

### Benefits
- No backend server required
- Secure email sending
- Real-time form submission
- Professional email templates
- Spam protection built-in

### Configuration Required
1. EmailJS account setup
2. Email service configuration (Gmail, Outlook, etc.)
3. Email template creation
4. Public key integration
5. Service and template ID configuration

### Security
- Public key is safe for frontend use
- Rate limiting prevents spam
- No sensitive credentials exposed
- HTTPS recommended for production

## Future Enhancements

- Blog section
- Client testimonials
- Portfolio/case studies
- Multi-language support
- Dark mode toggle
- Advanced animations
- Newsletter subscription
- Live chat integration

## Maintenance

- Update content as needed
- Monitor EmailJS usage and limits
- Keep dependencies updated
- Regular SEO audits
- Test contact forms regularly
- Monitor email delivery rates

## Troubleshooting

### Contact Form Issues
1. Check EmailJS configuration
2. Verify service and template IDs
3. Test with browser developer tools
4. Check EmailJS dashboard for errors
5. Verify email template variables

### Common Solutions
- Clear browser cache
- Check internet connection
- Verify EmailJS account status
- Test with different browsers
- Check spam folders for test emails

## Support

For any questions or modifications:
- **Technical Issues**: Contact your development team
- **EmailJS Issues**: Refer to `emailjs-setup.md`
- **General Inquiries**: info@sendmetech.com

---

**Built with ❤️ for SendMe Technologies Private Limited**
