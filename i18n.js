// UjrahTask - Bilingual i18n Engine (BN / EN)
(function () {
  const STORAGE_KEY = 'ujrah_lang';

  function normalize(str) {
    return (str || '').replace(/\s+/g, ' ').trim();
  }

  // Exact normalized HTML or text translations (Bangla -> English)
  const TRANSLATIONS = {
    // Announcement bar & Header
    'নৈতিক ও হালাল উপার্জনের স্বচ্ছ প্ল্যাটফর্ম | প্রতিটি সঠিক কাজের জন্য সংরক্ষিত ন্যায্য পারিশ্রমিক':
      'Transparent platform for ethical & halal earning | Fair compensation reserved for every valid task',
    'হালাল নীতিমালা অনুসরণীয়': 'Halal Policy Compliant',
    'হালাল মাইক্রো-আর্নিং': 'Halal Micro-Earning',
    'হোম': 'Home',
    'টাস্কসমূহ': 'Tasks',
    'যেভাবে কাজ করে': 'How It Works',
    'প্রশ্নোত্তর (FAQ)': 'FAQ',
    'নিয়মাবলী': 'Terms',
    'যোগাযোগ': 'Contact',
    'লগইন': 'Login',
    'সাইন আপ': 'Sign Up',
    'ব্যালেন্স:': 'Balance:',
    'টাকা তুলুন (মিনিমাম ৳৫০)': 'Withdraw (Min ৳50)',
    'আমার অ্যাকাউন্ট': 'My Account',

    // Hero section (index.html)
    'শরিয়াহ-সম্মত ও স্বচ্ছ মাইক্রোটাস্ক প্ল্যাটফর্ম': 'Shariah-Compliant & Transparent Microtask Platform',
    'হালাল কাজ করুন, <br> <span class="gradient-text">সততার সাথে আয়</span> ঘরে তুলুন':
      'Work Halal, <br> <span class="gradient-text">Earn Honestly</span> from Home',
    'কোনো জুয়া, সুদী স্কিম বা ভুয়া বিজ্ঞাপন নেই। ছোট ছোট দরকারি ডিজিটাল কাজ ও অফারওয়াল সার্ভে সম্পন্ন করুন। বিজ্ঞাপক যাচাই ও পর্যালোচনার পর বিকাশ, নগদ বা রকেটে নিশ্চিত পারিশ্রমিক বুঝে নিন।':
      'No gambling, interest-based schemes, or fake ads. Complete useful digital microtasks and offerwall surveys. Receive guaranteed payouts via bKash, Nagad, or Rocket after advertiser verification.',
    'সরাসরি কাজ শুরু করুন': 'Start Working Now',
    'ফ্রি অ্যাকাউন্ট খুলুন': 'Create Free Account',
    'বিকাশ, নগদ ও রকেটে <strong>সর্বনিম্ন উত্তোলন সীমা মাত্র ৳ ৫০.০০</strong> (কোনো হিডেন চার্জ নেই)':
      '<strong>Minimum withdrawal only ৳ 50.00</strong> via bKash, Nagad & Rocket (No hidden fees)',
    '<strong>স্বচ্ছতা নীতি:</strong> প্রতিটি টাস্ক বিজ্ঞাপক নেটওয়ার্ক দ্বারা পর্যবেক্ষণ করা হয়। ফেক প্রুফ বা ভিপিএন ব্যবহার করলে অ্যাকাউন্ট স্থায়ী ব্যান হবে।':
      '<strong>Transparency Policy:</strong> Every task is monitored by the advertiser network. Submitting fake proofs or using a VPN will result in a permanent ban.',

    // Halal 4-point section
    'আমাদের ৪-দফা হালাল প্রতিশ্রুতি': 'Our 4-Point Halal Commitment',
    'UjrahTask-এর প্রতিটি কাজ কঠোরভাবে নিরীক্ষা করা হয় যাতে আপনার উপার্জন সম্পূর্ণ হালাল ও বরকতময় থাকে।':
      'Every task on UjrahTask is strictly audited so your earnings remain completely halal and blessed.',
    'কোনো জুয়া বা বেটিং নয়': 'No Gambling or Betting',
    'ক্যাসিনো, বেটিং বা কোনো প্রকার জুয়ার প্রমোশন এখানে কঠোরভাবে নিষিদ্ধ।':
      'Casino, betting, or any form of gambling promotion is strictly prohibited here.',
    'সুদ বা ইনভেস্টমেন্ট স্কিম মুক্ত': 'Free from Interest & Investment Schemes',
    'টাকা ডিপোজিট করে বসে বসে লাভের কোনো ভুয়া স্কিম আমাদের সাইটে নেই।':
      'There are no fake deposit-and-profit schemes on our platform.',
    'অশ্লীলতামুক্ত কাজ': 'Clean & Ethical Tasks',
    'কোনো অশালীন কনটেন্ট বা ক্ষতিকর অ্যাপের প্রমোশন করা হয় না।':
      'No indecent content or harmful apps are ever promoted.',
    'ন্যায্য পারিশ্রমিক (উজরাহ)': 'Fair Compensation (Ujrah)',
    'বিজ্ঞাপকের ভেরিফিকেশন ও ট্র্যাকিং চার্জব্যাক সাইকেল শেষে নির্ধারিত মজুরি ওয়ার্কারের ব্যালেন্সে যোগ হয়।':
      'After advertiser verification and the chargeback cycle, the agreed wage is credited to the worker’s balance.',

    // Featured Tasks section
    'নির্বাচিত কাজসমূহ': 'Featured Tasks',
    'পছন্দের কাজ বেছে নিন ও সঠিক নিয়মে সম্পন্ন করুন': 'Choose Your Preferred Task & Complete Properly',
    'সকল কাজ': 'All Tasks',
    'অ্যাপ ও ওয়েবসাইট': 'Apps & Websites',
    'রিসার্চ ও সার্ভে': 'Research & Surveys',
    'ডাটা এন্ট্রি': 'Data Entry',
    'সমস্ত টাস্ক ও অফারওয়াল দেখুন': 'View All Tasks & Offerwalls',

    // How it works section
    '৩টি স্বচ্ছ ধাপ': '3 Transparent Steps',
    'কিভাবে কাজ করে টাকা তুলবেন?': 'How Does It Work & How to Withdraw?',
    '০১': '01',
    '০২': '02',
    '০৩': '03',
    'কাজ পছন্দ করুন': 'Choose a Task',
    'টাস্ক লিস্ট বা অফারওয়াল থেকে আপনার পছন্দের কাজটি বেছে নিন এবং বিস্তারিত নির্দেশনা পড়ুন।':
      'Pick a task from the task list or offerwall and read the detailed instructions carefully.',
    'সঠিক প্রমাণ জমা দিন': 'Submit Valid Proof',
    'কোনো প্রকার ভিপিএন বা ভুয়া তথ্য ছাড়া সততার সাথে কাজ সম্পন্ন করে স্ক্রিনশট বা প্রমাণের লিংক সাবমিট করুন।':
      'Complete the task honestly without any VPN or fake info, then submit your screenshot or proof link.',
    'ভেরিফিকেশন ও পেমেন্ট': 'Verification & Payout',
    'টাস্ক পর্যালোচনার পর পেমেন্ট অনুমোদিত হয়। কোয়ালিটি যাচাই ও বিজ্ঞাপক চার্জব্যাক রোধে ৭-১৪ দিন হোল্ড থাকতে পারে।':
      'Payment is approved after task review. A 7–14 day hold may apply for quality checks and chargeback prevention.',

    // Tasks Page
    'সকল <span class="gradient-text">টাস্ক ও অফারওয়াল</span>': 'All <span class="gradient-text">Tasks & Offerwalls</span>',
    'প্রত্যেকটি কাজ নির্ধারিত গাইডলাইন অনুযায়ী সম্পন্ন করুন। বিজ্ঞাপক পোস্টব্যাক ও পর্যালোচনার পর পারিশ্রমিক যোগ হবে।':
      'Complete every task according to the given guidelines. Rewards are credited after advertiser postback and review.',
    'আপকামিং অফারওয়াল সার্ভিসেস': 'Upcoming Offerwall Services',
    'অফারওয়াল ইন্টিগ্রেশন (শীঘ্রই চালু হচ্ছে)': 'Offerwall Integrations (Launching Soon)',
    'CPX Research লাইভ সার্ভে ওয়াল': 'CPX Research Live Survey Wall',
    'সার্ভে অ্যাক্টিভ': 'Surveys Active',
    'আমরা Lootably ও CPX Research এর সাথে পার্টনারশিপের জন্য আবেদন প্রক্রিয়ায় আছি; চূড়ান্ত অনুমোদন পাওয়ার পর সার্ভিস চালু হবে।':
      'We are in the partnership approval process with Lootably and CPX Research; the service will launch once final approval is received.',
    'সার্ভে ওয়াল লোড হচ্ছে...': 'Loading survey wall...',
    'শীঘ্রই আসছে': 'Coming Soon',
    'বিশ্বখ্যাত অ্যাপস ও প্ল্যাটফর্মের সাইন-আপ ও টেস্টিং ক্যাম্পেইন। নেটওয়ার্ক ভেরিফিকেশন সাপেক্ষে চালু হবে।':
      'Sign-up and testing campaigns from trusted global apps & platforms. Launching pending network verification.',
    'ইন্টিগ্রেশন প্রক্রিয়াধীন': 'Integration in progress',
    'শীঘ্রই উন্মুক্ত': 'Opening Soon',
    'ডাইরেক্ট ক্যাম্পেইন': 'Direct Campaigns',
    'ম্যানুয়াল রিভিউ ও স্পেসিফিক মাইক্রোটাস্ক': 'Manual Review & Specific Microtasks',
    'অ্যাপ ও ওয়েবসাইট টেস্ট': 'App & Website Testing',
    'ডাটা এন্ট্রি ও প্রুফরিড': 'Data Entry & Proofreading',

    // Wallet & Task Modals
    'আমার ওয়ালেট ও উইথড্র': 'My Wallet & Withdraw',
    'উত্তোলনযোগ্য ব্যালেন্স': 'Available Balance',
    'যাচাই প্রক্রিয়াধীন': 'Pending Verification',
    'মোট উত্তোলিত': 'Total Withdrawn',
    '<strong>উত্তোলন পলিসি:</strong> সর্বনিম্ন উত্তোলন সীমা <strong>৳ ৫০.০০</strong>। বিজ্ঞাপক পোস্টব্যাক ও কোয়ালিটি যাচাইয়ে ৭-১৪ দিন রিভিউ হোল্ড প্রযোজ্য হতে পারে।':
      '<strong>Withdrawal Policy:</strong> Minimum withdrawal is <strong>৳ 50.00</strong>. A 7–14 day review hold may apply for advertiser postback & quality verification.',
    'উত্তোলনের মাধ্যম সিলেক্ট করুন:': 'Select Withdrawal Method:',
    'বিকাশ (bKash)': 'bKash',
    'নগদ (Nagad)': 'Nagad',
    'রকেট (Rocket)': 'Rocket',
    'মোবাইল নম্বর (ব্যক্তিগত অ্যাকাউন্ট):': 'Mobile Number (Personal Account):',
    'টাকার পরিমাণ (সর্বনিম্ন ৳৫০):': 'Amount (Minimum ৳50):',
    'উইথড্র রিকোয়েস্ট পাঠান (সর্বনিম্ন ৳৫০)': 'Send Withdraw Request (Min ৳50)',
    'সাম্প্রতিক লেনদেন': 'Recent Transactions',
    'বর্তমানে কোনো পেন্ডিং লেনদেন নেই। কাজ সম্পন্ন করে ব্যালেন্স তৈরি করুন।':
      'No pending transactions yet. Complete tasks to build your balance.',
    'টাস্কের শিরোনাম': 'Task Title',
    'কাজের সঠিক নিয়ম ও ধাপসমূহ:': 'Task Instructions & Steps:',
    '<strong>সতর্কতা:</strong> ভিপিএন বা ভুয়া প্রমাণ দিলে আবেদন বাতিল ও একাউন্ট স্থায়ীভাবে বন্ধ হবে। বিজ্ঞাপকের অডিট ও চার্জব্যাক প্রতিরোধে ৭-১৪ দিন পর্যন্ত হোল্ড থাকতে পারে।':
      '<strong>Warning:</strong> Submitting fake proof or using a VPN will reject your submission and permanently ban your account. A 7–14 day hold may apply for advertiser audit.',
    'আপনার কাজের বিবরণ বা প্রমাণের লিংক লিখুন:': 'Enter your work details or proof link:',
    'স্ক্রিনশট লিংক (যদি প্রযোজ্য হয়):': 'Screenshot Link (if applicable):',
    'প্রুফ সাবমিট করুন': 'Submit Proof',

    // Auth Pages (Login & Signup)
    'অ্যাকাউন্টে লগইন করুন': 'Login to Your Account',
    'আপনার ইউজারনেম/ইমেইল ও পাসওয়ার্ড দিয়ে একাউন্টে প্রবেশ করুন': 'Sign in using your email or mobile number and password',
    'ইমেইল অথবা মোবাইল নম্বর': 'Email or Mobile Number',
    'পাসওয়ার্ড': 'Password',
    'পাসওয়ার্ড ভুলে গেছেন?': 'Forgot password?',
    'আমাকে মনে রাখুন': 'Remember me',
    'লগইন করুন': 'Login',
    'এখনো কোনো অ্যাকাউন্ট নেই? <a href="signup.html" class="text-emerald font-bold">নতুন অ্যাকাউন্ট তৈরি করুন</a>':
      'Don’t have an account yet? <a href="signup.html" class="text-emerald font-bold">Create a new account</a>',
    '১টি ডিভাইসে কেবল ১টি অ্যাকাউন্ট অনুমোদিত। ভিপিএন ব্যবহার সম্পূর্ণ নিষিদ্ধ।':
      'Only 1 account per device is allowed. VPN usage is strictly prohibited.',
    'নতুন অ্যাকাউন্ট তৈরি করুন': 'Create a New Account',
    'বিনামূল্যে অ্যাকাউন্ট খুলে আজই নৈতিক ও হালাল টাস্কে অংশ নিন': 'Open a free account and start ethical & halal tasks today',
    'আপনার পূর্ণ নাম': 'Your Full Name',
    'ইমেইল ঠিকানা': 'Email Address',
    'মোবাইল নম্বর (বিকাশ/নগদ)': 'Mobile Number (bKash/Nagad)',
    'পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর)': 'Password (min 6 characters)',
    'পাসওয়ার্ড নিশ্চিত করুন': 'Confirm Password',
    'আমি প্ল্যাটফর্মের <a href="terms.html" target="_blank" class="text-emerald">ব্যবহারের শর্তাবলী</a> ও <a href="privacy.html" target="_blank" class="text-emerald">গোপনীয়তা নীতি</a> পড়েছি এবং সম্মত হচ্ছি।':
      'I have read and agree to the <a href="terms.html" target="_blank" class="text-emerald">Terms of Service</a> and <a href="privacy.html" target="_blank" class="text-emerald">Privacy Policy</a>.',
    'আমি নিশ্চিত করছি যে আমি কোনো ভিপিএন, প্রক্সি বা ডুপ্লিকেট অ্যাকাউন্ট ব্যবহার করব না।':
      'I confirm that I will not use any VPN, proxy, or duplicate accounts.',
    'অ্যাকাউন্ট সম্পূর্ণ করুন': 'Complete Registration',
    'ইতিমধ্যেই অ্যাকাউন্ট আছে? <a href="login.html" class="text-emerald font-bold">লগইন করুন</a>':
      'Already have an account? <a href="login.html" class="text-emerald font-bold">Login</a>',

    // About / FAQ / Contact / Terms / Privacy Page Heroes
    'আমাদের সম্পর্কে ও <span class="gradient-text">কার্যপদ্ধতি</span>': 'About Us & <span class="gradient-text">How It Works</span>',
    'UjrahTask-এর লক্ষ্য, অফারওয়াল পার্টনারশিপ ও স্বচ্ছ টাস্ক রিভিউ সিস্টেম সম্পর্কে জানুন।':
      'Learn about UjrahTask’s mission, offerwall partnerships, and transparent task review system.',
    'সাধারণ জিজ্ঞাসা ও <span class="gradient-text">উত্তর (FAQ)</span>': 'Frequently Asked <span class="gradient-text">Questions (FAQ)</span>',
    'যোগাযোগ ও <span class="gradient-text">সাপোর্ট</span>': 'Contact & <span class="gradient-text">Support</span>',
    'ব্যবহারের <span class="gradient-text">শর্তাবলী</span>': 'Terms of <span class="gradient-text">Service</span>',
    'প্রাইভেসি <span class="gradient-text">পলিসি</span>': 'Privacy <span class="gradient-text">Policy</span>',

    // Footer
    'সততা ও স্বচ্ছতার সাথে হালাল উপার্জনের সুযোগ তৈরি করাই আমাদের অঙ্গীকার। কোনো প্রকার প্রতারণা বা স্প্যাম সহ্য করা হয় না।':
      'Our commitment is to create halal earning opportunities with honesty and transparency. Fraud or spam is never tolerated.',
    'কোম্পানি ও নীতিমালা': 'Company & Policies',
    'আমাদের সম্পর্কে ও নিয়ম': 'About Us & Rules',
    'সাধারণ জিজ্ঞাসা (FAQ)': 'FAQ',
    'ব্যবহারের শর্তাবলী (Terms)': 'Terms of Service',
    'প্রাইভেসি পলিসি (Privacy)': 'Privacy Policy',
    'যোগাযোগ ও সাপোর্ট': 'Contact & Support',
    'সমর্থিত উত্তোলনের মাধ্যম': 'Supported Payout Methods',
    'টাস্ক ভেরিফাই হওয়ার পর পেমেন্ট, কোয়ালিটি যাচাইয়ে ৭-১৪ দিন হোল্ড থাকতে পারে।':
      'Payouts are processed after task verification; a 7–14 day hold may apply for quality checks.',
    '© ২০২৬ UjrahTask. সর্বস্বত্ব সংরক্ষিত।': '© 2026 UjrahTask. All rights reserved.',
    '&copy; ২০২৬ UjrahTask. সর্বস্বত্ব সংরক্ষিত।': '&copy; 2026 UjrahTask. All rights reserved.'
  };

  // Placeholder translations
  const PLACEHOLDER_TRANSLATIONS = {
    'টাকার পরিমাণ লিখুন (সর্বনিম্ন ৳৫০)': 'Enter amount (Min ৳50)',
    'যেমন: কাজ শেষ করেছি, প্রোফাইল নাম / ইউজারনেম / ট্রানজেকশন আইডি...':
      'e.g., Task completed, profile name / username / transaction ID...',
    'https://imgur.com/ বা গুগল ড্রাইভ ভিউ লিংক': 'https://imgur.com/ or Google Drive view link',
    'example@gmail.com বা 017XXXXXXXX': 'example@gmail.com or 017XXXXXXXX',
    'আপনার গোপন পাসওয়ার্ড দিন': 'Enter your password',
    'যেমন: তানভীর হাসান': 'e.g., Tanvir Hasan'
  };

  // Document title translations
  const TITLE_TRANSLATIONS = {
    'UjrahTask | হালাল মাইক্রোটাস্ক ও আর্নিং প্ল্যাটফর্ম': 'UjrahTask | Halal Microtask & Earning Platform',
    'টাস্কসমূহ | UjrahTask': 'Tasks | UjrahTask',
    'আমাদের সম্পর্কে | UjrahTask': 'About Us | UjrahTask',
    'প্রশ্নোত্তর (FAQ) | UjrahTask': 'FAQ | UjrahTask',
    'যোগাযোগ | UjrahTask': 'Contact | UjrahTask',
    'লগইন | UjrahTask': 'Login | UjrahTask',
    'সাইন আপ | UjrahTask': 'Sign Up | UjrahTask',
    'নিয়মাবলী | UjrahTask': 'Terms of Service | UjrahTask',
    'প্রাইভেসি পলিসি | UjrahTask': 'Privacy Policy | UjrahTask'
  };

  // Dynamic strings helper for app.js
  const DYNAMIC_EN = {
    'ব্যালেন্স:': 'Balance:',
    'টাকা তুলুন (মিনিমাম ৳৫০)': 'Withdraw (Min ৳50)',
    'আমার অ্যাকাউন্ট': 'My Account',
    'লগইন': 'Login',
    'সাইন আপ': 'Sign Up',
    'লগআউট': 'Logout',
    'শুরু করুন': 'Start Task',
    'এই ক্যাটাগরিতে বর্তমানে কোনো কাজ খালি নেই। অন্য ক্যাটাগরি চেক করুন।':
      'No tasks available in this category right now. Please check another category.',
    'বর্তমানে কোনো ডাইরেক্ট মাইক্রোটাস্ক নেই। নতুন ভেরিফাইড টাস্ক শীঘ্রই যুক্ত হবে — ততক্ষণ লাইভ সার্ভে ওয়াল ব্যবহার করতে পারেন।':
      'No direct microtasks available right now. New verified tasks will be added soon — in the meantime, you can use our live survey wall.',
    'টাস্ক শুরু করতে অনুগ্রহ করে প্রথমে লগইন বা সাইন আপ করুন।':
      'Please login or sign up first to start a task.',
    'সফলভাবে লগআউট হয়েছে': 'Logged out successfully',
    'অনুগ্রহ করে কাজের বিবরণ বা প্রমাণের প্রমাণ লিখুন': 'Please enter your work details or proof',
    'সার্ভে শুরু করুন': 'Start Survey',
    'সার্ভে ওয়াল লোড হচ্ছে...': 'Loading survey wall...'
  };

  function getLang() {
    return localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'bn';
  }

  function t(bnText) {
    if (getLang() === 'en') {
      return DYNAMIC_EN[bnText] || TRANSLATIONS[normalize(bnText)] || bnText;
    }
    return bnText;
  }

  // Extract leading <i> icon HTML if present, so we can translate text cleanly while keeping icons
  function splitLeadingIcon(html) {
    const match = html.match(/^\s*(<i\b[^>]*><\/i>\s*)/i);
    if (match) {
      return { icon: match[1], rest: html.slice(match[0].length) };
    }
    return { icon: '', rest: html };
  }

  function applyTranslations() {
    const lang = getLang();
    document.documentElement.lang = lang;

    // Update active state on all lang switcher buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    // Translate document title
    if (!document.documentElement.dataset.bnTitle) {
      document.documentElement.dataset.bnTitle = document.title;
    }
    const bnTitle = document.documentElement.dataset.bnTitle;
    document.title = lang === 'en' ? (TITLE_TRANSLATIONS[normalize(bnTitle)] || bnTitle) : bnTitle;

    // Translate matching elements
    const selectors = 'h1, h2, h3, h4, p, a, button, span, label, li, .hero-badge, .step-number';
    document.querySelectorAll(selectors).forEach(el => {
      // Skip elements that contain other block/complex structure unless they are in TRANSLATIONS directly
      if (el.classList.contains('lang-btn')) return;

      if (!el.dataset.bnHtml) {
        el.dataset.bnHtml = el.innerHTML;
      }

      const originalHtml = el.dataset.bnHtml;
      if (lang === 'bn') {
        if (el.innerHTML !== originalHtml) {
          el.innerHTML = originalHtml;
        }
        return;
      }

      const normFull = normalize(originalHtml);
      if (TRANSLATIONS[normFull]) {
        el.innerHTML = TRANSLATIONS[normFull];
        return;
      }

      const { icon, rest } = splitLeadingIcon(originalHtml);
      const normRest = normalize(rest);
      if (icon && TRANSLATIONS[normRest]) {
        el.innerHTML = icon + TRANSLATIONS[normRest];
      }
    });

    // Translate input/textarea placeholders
    document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(el => {
      if (!el.dataset.bnPlaceholder) {
        el.dataset.bnPlaceholder = el.getAttribute('placeholder') || '';
      }
      const orig = el.dataset.bnPlaceholder;
      el.setAttribute('placeholder', lang === 'en' ? (PLACEHOLDER_TRANSLATIONS[normalize(orig)] || orig) : orig);
    });
  }

  function setLang(lang) {
    const target = lang === 'en' ? 'en' : 'bn';
    localStorage.setItem(STORAGE_KEY, target);
    applyTranslations();
    document.dispatchEvent(new CustomEvent('ujrah:langchange', { detail: { lang: target } }));
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        setLang(btn.dataset.lang);
      });
    });
    applyTranslations();
  });

  window.ujrahI18n = {
    getLang,
    setLang,
    t,
    applyTranslations
  };
})();
