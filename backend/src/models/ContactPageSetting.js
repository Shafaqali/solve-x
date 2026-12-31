const mongoose = require('mongoose');

module.exports = mongoose.model('ContactPageSetting', new mongoose.Schema({
  key: { type: String, default: 'main', unique: true },
  formTitle: { type: String, default: 'Tell us about your project', trim: true },
  formSubtitle: { type: String, default: 'Share a few details about your project. We will get in touch to discuss the next steps.', trim: true },
  sidebarLabel: { type: String, default: 'Contact details', trim: true },
  teamTitle: { type: String, default: 'Meet the team', trim: true },
  teamSubtitle: { type: String, default: 'Ready to discuss your project', trim: true },
  teamStatus: { type: String, default: 'Start with a conversation', trim: true },
  officesTitle: { type: String, default: 'Our Offices', trim: true },
  methodsTitle: { type: String, default: 'Other Ways to Reach Us', trim: true },
  email: { type: String, default: 'hello@solvex.example', trim: true },
  emailLabel: { type: String, default: 'Email us directly', trim: true },
  linkedinUrl: { type: String, default: '', trim: true },
  linkedinLabel: { type: String, default: 'Connect on LinkedIn', trim: true },
  footerCtaTitle: { type: String, default: 'Ready to start your project?', trim: true },
  footerCtaSubtitle: { type: String, default: 'Get a free consultation from our experts.', trim: true },
  footerCtaButton: { type: String, default: 'Get in touch →', trim: true }
}, { timestamps: true }));
