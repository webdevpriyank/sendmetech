# EmailJS Configuration Guide for SendMe Technologies

## Overview
EmailJS has been successfully integrated into all contact forms on the SendMe Technologies website. This allows forms to send emails directly from the frontend without requiring a backend server.

## Current Configuration ✅

The website is already configured with the following EmailJS credentials:

- **Public Key**: `A4Oao-xWolYhPQLCL`
- **Service ID**: `service_pkaun4n`
- **Contact Template ID**: `template_dksvve5`
- **Demo Template ID**: `template_mvu42p7`

## Active Features

### 1. Contact Forms Integrated
- ✅ Main page contact form (index.html)
- ✅ Detailed contact page form (contact.html)
- ✅ Real-time form validation
- ✅ Loading states and success/error messages
- ✅ Form reset on successful submission

### 2. Email Templates
Two email templates are configured:

#### Contact Form Template (`template_dksvve5`)
Used for general contact inquiries with fields:
- Name, Email, Phone, Company
- Service interested in
- Budget and timeline
- Project details/message

#### Demo Request Template (`template_mvu42p7`)
Used for demo requests with fields:
- Name, Email, Phone, Company
- Preferred demo time
- Business type
- Special requirements

### 3. Form Validation
- Required field validation
- Email format validation
- Phone number formatting
- Real-time feedback

### 4. User Experience
- Loading animations during submission
- Success/error notifications
- Auto-hide messages after 5-8 seconds
- Form reset on successful submission
- Fallback handling for offline testing

## Template Variables Used

### Contact Form Variables:
- `from_name`: User's full name
- `from_email`: User's email address
- `phone`: User's phone number
- `company`: User's company name
- `service`: Selected service
- `budget`: Project budget range
- `timeline`: Project timeline
- `message`: Project details
- `to_name`: "SendMe Technologies Team"
- `form_type`: "Contact Form"

### Demo Form Variables:
- `from_name`: User's full name
- `from_email`: User's email address
- `phone`: User's phone number
- `company`: User's company name
- `preferred_time`: Preferred demo time
- `business_type`: Type of business
- `to_name`: "SendMe Technologies Team"
- `form_type`: "Demo Request"

## Files Updated

1. **index.html** - Main page contact form
2. **contact.html** - Detailed contact page
3. **js/emailjs-config.js** - Reusable configuration file
4. **emailjs-setup.md** - This documentation

## Testing

The forms are ready to use and will:
1. Send emails to your configured email address
2. Show success/error messages to users
3. Reset forms after successful submission
4. Provide fallback functionality for testing

## Email Template Structure

### Recommended Email Template Content:

**Subject**: `New {{form_type}} - {{service}} Inquiry`

**Body**:
```
Hello {{to_name}},

You have received a new {{form_type}} from your website.

CONTACT DETAILS:
Name: {{from_name}}
Email: {{from_email}}
Phone: {{phone}}
Company: {{company}}

PROJECT INFORMATION:
Service: {{service}}
Budget: {{budget}}
Timeline: {{timeline}}

MESSAGE:
{{message}}

---
This email was sent from the SendMe Technologies website contact form.
```

## Security Features

- ✅ Public key is safe for frontend use
- ✅ Rate limiting prevents spam
- ✅ No sensitive credentials exposed
- ✅ HTTPS recommended for production
- ✅ Client-side validation

## Monitoring

To monitor email delivery:
1. Check your EmailJS dashboard for send statistics
2. Monitor your email inbox for form submissions
3. Check browser console for any errors
4. Test forms regularly to ensure functionality

## Troubleshooting

### If emails are not being received:
1. Check spam/junk folders
2. Verify EmailJS dashboard for failed sends
3. Check browser console for JavaScript errors
4. Ensure internet connection is stable

### If forms show errors:
1. Check browser console for detailed error messages
2. Verify EmailJS service status
3. Test with different browsers
4. Check form field validation

## Support

For technical issues:
- Check browser developer tools console
- Review EmailJS dashboard logs
- Test forms in different browsers
- Contact development team if needed

For EmailJS specific issues:
- [EmailJS Documentation](https://www.emailjs.com/docs/)
- [EmailJS Support](https://www.emailjs.com/support/)

---

**Status**: ✅ Fully Configured and Ready to Use
**Last Updated**: Current
**Configuration**: Production Ready
