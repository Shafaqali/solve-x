const express = require('express');
const ContactPageSetting = require('../models/ContactPageSetting');
const requireAuth = require('../middleware/auth');
const requireDirectSave = require('../middleware/auth').requireDirectSave;
const { requireResourceRead } = require('../utils/accessControl');
const router = express.Router();

const defaults = {
  key: 'main',
  formTitle: 'Tell us about your project',
  formSubtitle: 'Share a few details about your project. We will get in touch to discuss the next steps.',
  sidebarLabel: 'Contact details',
  teamTitle: 'Meet the team',
  teamSubtitle: 'Ready to discuss your project',
  teamStatus: 'Start with a conversation',
  officesTitle: 'Our Offices',
  methodsTitle: 'Other Ways to Reach Us',
  email: 'hello@solvex.example',
  emailLabel: 'Email us directly',
  linkedinUrl: '',
  linkedinLabel: 'Connect on LinkedIn',
  footerCtaTitle: 'Ready to start your project?',
  footerCtaSubtitle: 'Get a free consultation from our experts.',
  footerCtaButton: 'Get in touch →'
};

const getSettings = async () => {
  const doc = await ContactPageSetting.findOne({ key: 'main' }).lean();
  return { ...defaults, ...(doc || {}) };
};

router.get('/', requireAuth, requireResourceRead('contactPage'), async (req, res, next) => {
  try { res.json(await getSettings()); } catch (err) { next(err); }
});

router.put('/', requireAuth, requireDirectSave, async (req, res, next) => {
  try {
    const payload = { ...req.body, key: 'main' };
    delete payload._id;
    const doc = await ContactPageSetting.findOneAndUpdate(
      { key: 'main' },
      payload,
      { upsert: true, new: true, runValidators: true }
    ).lean();
    res.json({ ...defaults, ...doc });
  } catch (err) { next(err); }
});

module.exports = { router, getSettings, defaults };
