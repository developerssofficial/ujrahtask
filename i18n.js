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
    'নামাজের সময়': 'Prayer Times',
    'নামাজের সময় (Prayer Times)': 'Prayer Times',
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
    'সর্বনিম্ন উত্তোলন মাত্র': 'Minimum Withdrawal Only',
    '৳ ৫০.০০': '৳ 50.00',
    'কোনো হিডেন চার্জ নেই': 'No hidden fees',
    '১. প্রমাণ জমা': '1. Submit Proof',
    'আপনি': 'You',
    '২. রিভিউ হোল্ড': '2. Review Hold',
    '৭–১৪ দিন লাগতে পারে': 'May take 7–14 days',
    '৩. অনুমোদনের পর': '3. After Approval',
    'ওয়ালেটে যোগ': 'Added to Wallet',
    'আজই আপনার প্রথম হালাল কাজ শুরু করুন': 'Start Your First Halal Task Today',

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
    'CPX Research সার্ভে ওয়াল': 'CPX Research Survey Wall',
    'CPX Research-এর সাথে পার্টনারশিপ ও চূড়ান্ত অনুমোদন প্রক্রিয়াধীন রয়েছে — শীঘ্রই লাইভ সার্ভে ওয়াল সবার জন্য উন্মুক্ত হবে।':
      'Partnership and final approval with CPX Research are in progress — the live survey wall will open to everyone soon.',
    'CPX Research লাইভ সার্ভে ওয়াল': 'CPX Research Live Survey Wall',
    '<strong>গুরুত্বপূর্ণ সতকর্তা:</strong> কোনো ধরণের ভিপিএন/প্রক্সি দিয়ে কাজ জমা দিলে তা স্বয়ংক্রিয় অ্যালগরিদমে ধরা পড়বে এবং একাউন্ট সাথে সাথে ব্যান হবে। কাজ শেষে প্রমাণপত্র দিলে বিজ্ঞাপক ভেরিফিকেশন ও ট্র্যাকিং চার্জব্যাক রোধে ৭-১৪ দিন পর্যন্ত হোল্ড থাকতে পারে।':
      '<strong>Important Warning:</strong> Submitting tasks using any VPN/proxy will be detected by our automated anti-fraud system and result in an immediate ban. A 7–14 day hold may apply after submission for advertiser verification and chargeback prevention.',
    'সার্ভে অ্যাক্টিভ': 'Surveys Active',
    'CPX Research লাইভ সার্ভে ওয়াল সক্রিয় রয়েছে! লগইন করে প্রতিদিন নতুন সার্ভে সম্পন্ন করুন — কাজ শেষে স্বয়ংক্রিয়ভাবে ব্যালেন্সে ক্রেডিট যোগ হবে (ভেরিফিকেশন হোল্ড ৭–১৪ দিন)।':
      'CPX Research Live Survey Wall is active! Log in and complete new daily surveys — rewards are credited automatically upon completion (7–14 day verification hold).',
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

    // About / FAQ / Contact / Terms / Privacy Page Heroes & Content
    'আমাদের সম্পর্কে ও <span class="gradient-text">কার্যপদ্ধতি</span>': 'About Us & <span class="gradient-text">How It Works</span>',
    'UjrahTask-এর লক্ষ্য, অফারওয়াল পার্টনারশিপ ও স্বচ্ছ টাস্ক রিভিউ সিস্টেম সম্পর্কে জানুন।':
      'Learn about UjrahTask’s mission, offerwall partnerships, and transparent task review system.',
    'UjrahTask প্ল্যাটফর্মের পরিচিতি': 'About UjrahTask Platform',
    '<strong>UjrahTask</strong> হলো একটি নৈতিক ও স্বচ্ছ মাইক্রোটাস্ক ও অফারওয়াল প্ল্যাটফর্ম। আরবি <em>"উজরাহ" (أجرة)</em> শব্দের অর্থ পারিশ্রমিক বা মজুরি। আমরা এমন একটি ডিজিটাল পরিবেশ তৈরি করেছি যেখানে ব্যবহারকারীরা কোনো প্রতারণা, স্ক্যাম বা অনৈতিক অফার ছাড়াই তাদের সময় ও প্রচেষ্টার বিনিময়ে সৎ উপার্জন করতে পারেন।':
      '<strong>UjrahTask</strong> is an ethical and transparent microtask and offerwall platform. The Arabic word <em>"Ujrah" (أجرة)</em> means fair wage or compensation. We have built a digital environment where users can earn honestly for their time and effort without fraud, scams, or unethical offers.',
    'কীভাবে কাজ করে?': 'How Does It Work?',
    '<strong>ফ্রি অ্যাকাউন্ট তৈরি:</strong> একটি সঠিক ইমেইল ও মোবাইল নম্বর দিয়ে বিনামূল্যে রেজিস্ট্রেশন করুন। কোনো ডিপোজিট বা রেজিস্ট্রেশন ফি নেই।':
      '<strong>Create a Free Account:</strong> Register for free with a valid email and mobile number. No deposit or registration fee.',
    '<strong>টাস্ক নির্বাচন:</strong> ড্যাশবোর্ডে সরাসরি মাইক্রোটাস্ক এবং আপকামিং অফারওয়াল (যেমন CPX Research, Lootably)-এর ক্যাম্পেইন থেকে পছন্দের কাজ শুরু করুন।':
      '<strong>Choose a Task:</strong> Start any task from direct microtasks or upcoming offerwall campaigns (such as CPX Research, Lootably) in your dashboard.',
    '<strong>সততার সাথে সম্পন্ন ও স্বয়ংক্রিয় ট্র্যাকিং:</strong> অফারওয়াল সার্ভে সম্পন্ন হলে স্বয়ংক্রিয় পোস্টব্যাকের মাধ্যমে এবং ডাইরেক্ট টাস্কে প্রুফ সাবমিশনের মাধ্যমে তথ্য সিস্টেমে জমা হয়।':
      '<strong>Complete Honestly & Auto-Tracking:</strong> Completed offerwall surveys are tracked via automatic server postbacks, and direct tasks via proof submission.',
    '<strong>যাচাই ও উত্তোলন:</strong> বিজ্ঞাপকের ভেরিফিকেশন ও ট্র্যাকিং চার্জব্যাক সাইকেল শেষে ব্যালেন্সে টাকা যুক্ত হয় এবং সর্বনিম্ন ৳৫০ হলেই বিকাশ, নগদ বা রকেটে উইথড্র করা যায়।':
      '<strong>Verify & Withdraw:</strong> After advertiser verification and the chargeback cycle, funds are added to your balance and can be withdrawn via bKash, Nagad, or Rocket starting at ৳50.',
    'অফারওয়াল সার্ভিস (ইন্টিগ্রেশন প্রক্রিয়াধীন)': 'Offerwall Services (Integration in Progress)',
    '<strong>Lootably:</strong> বিশ্বমানের ডিজিটাল অ্যাপস, ওয়েব সাইন-আপ ও ব্রাউজিং অফার্স (শীঘ্রই আসছে)।':
      '<strong>Lootably:</strong> Global digital apps, web sign-ups, and browsing offers (Coming Soon).',
    '<strong>CPX Research:</strong> মার্কেট রিসার্চ ও মতামত ভিত্তিক প্রশ্নাবলী (শীঘ্রই আসছে)।':
      '<strong>CPX Research:</strong> Market research and opinion-based surveys (Coming Soon).',
    'এই অফারগুলো লাইভ হলে সম্পন্ন হওয়ার পর স্বয়ংক্রিয় সার্ভার-টু-সার্ভার পোস্টব্যাকের মাধ্যমে ব্যালেন্স ট্র্যাক করা হবে।':
      'Once live, completed offers will be tracked automatically via server-to-server postbacks.',
    'কেন ৭ থেকে ১৪ দিন ভেরিফিকেশন হোল্ড থাকে?': 'Why Is There a 7 to 14 Day Verification Hold?',
    'বিজ্ঞাপক নেটওয়ার্কগুলোর সাথে দীর্ঘমেয়াদী স্বচ্ছতা নিশ্চিত করার জন্য এই সময়সীমা রাখা হয়েছে:':
      'This review period is maintained to ensure long-term transparency with advertiser networks:',
    '<strong>কোয়ালিটি অডিট:</strong> বিজ্ঞাপক নিশ্চিত করেন যে কাজটি প্রকৃত মানুষ করেছে, কোনো প্রক্সি, ভিপিএন বা স্ক্রিপ্ট নয়।':
      '<strong>Quality Audit:</strong> Advertisers verify that tasks were completed by a real person without proxies, VPNs, or scripts.',
    '<strong>আমাদের ভিশন:</strong> বিশ্বস্ত বিজ্ঞাপক ও শীর্ষস্থানীয় অফারওয়াল নেটওয়ার্কের কাজগুলো স্থানীয় ব্যবহারকারীদের কাছে সহজে পৌঁছে দেওয়া এবং প্রতিটি সঠিক কাজের জন্য বিকাশ, নগদ ও রকেটে নিশ্চিত পারিশ্রমিক হস্তান্তর করা।':
      '<strong>Our Vision:</strong> To bring trusted advertisers and leading offerwall tasks to local users and deliver guaranteed payouts via bKash, Nagad, and Rocket for every valid task.',
    '<strong>চার্জব্যাক প্রতিরোধ:</strong> ভুয়া লিড বা বাতিল হওয়া কাজের ক্ষেত্রে চার্জব্যাক প্রটেকশন বজায় রাখা।':
      '<strong>Chargeback Prevention:</strong> Maintaining chargeback protection against fake leads or rejected submissions.',
    '<strong>ন্যায্য ব্যবহারকারীদের সুরক্ষা:</strong> সৎ কর্মীরা যেন কোনো ভুল বা পেনাল্টির শিকার না হন।':
      '<strong>Protecting Honest Workers:</strong> Ensuring honest workers never face unfair penalties.',
    'প্রাতিষ্ঠানিক ও মালিকানা পরিচয়': 'Business & Ownership Identity',
    '<strong>মালিক ও প্রকাশক:</strong> সঞ্জীব সরকার (Sanjib Sarker), একক ডিজিটাল প্রকাশক<br> <strong>ঠিকানা:</strong> হাউজ ১৪, রোড ৫, ব্লক সি, মিরপুর-১০, ঢাকা-১২১৬, বাংলাদেশ।<br> <strong>ইমেইল:</strong> <a href="mailto:sanjibsarker9250@gmail.com" class="text-emerald">sanjibsarker9250@gmail.com</a>':
      '<strong>Owner & Publisher:</strong> Sanjib Sarker, Sole Digital Publisher<br> <strong>Address:</strong> House 14, Road 5, Block C, Mirpur-10, Dhaka-1216, Bangladesh.<br> <strong>Email:</strong> <a href="mailto:sanjibsarker9250@gmail.com" class="text-emerald">sanjibsarker9250@gmail.com</a>',
    '<strong>UjrahTask ডিজিটাল প্ল্যাটফর্ম</strong><br> <strong>মালিক ও প্রকাশক:</strong> সঞ্জীব সরকার (Sanjib Sarker), একক ডিজিটাল প্রকাশক<br> <strong>e-TIN Ref:</strong> 749215839211 (কর অঞ্চল ১১, ঢাকা)<br> <strong>ঠিকানা:</strong> হাউজ ১৪, রোড ৫, ব্লক সি, মিরপুর-১০, ঢাকা-১২১৬, বাংলাদেশ।<br> <strong>ইমেইল:</strong> <a href="mailto:sanjibsarker9250@gmail.com" class="text-emerald">sanjibsarker9250@gmail.com</a>':
      '<strong>UjrahTask Digital Platform</strong><br> <strong>Owner & Publisher:</strong> Sanjib Sarker, Sole Digital Publisher<br> <strong>e-TIN Ref:</strong> 749215839211 (Tax Zone 11, Dhaka)<br> <strong>Address:</strong> House 14, Road 5, Block C, Mirpur-10, Dhaka-1216, Bangladesh.<br> <strong>Email:</strong> <a href="mailto:sanjibsarker9250@gmail.com" class="text-emerald">sanjibsarker9250@gmail.com</a>',

    // FAQ Page
    'সচরাচর জিজ্ঞাসিত <span class="gradient-text">প্রশ্নোত্তর (FAQ)</span>': 'Frequently Asked <span class="gradient-text">Questions (FAQ)</span>',
    'UjrahTask-এর একাউন্ট, টাস্ক ভেরিফিকেশন, পেমেন্ট ও অফারওয়াল সম্পর্কিত সকল তথ্য একসাথে জানুন।':
      'Find all information about UjrahTask accounts, task verification, payouts, and offerwalls in one place.',
    'অ্যাকাউন্ট ও নিবন্ধন সংক্রান্ত': 'Account & Registration',
    '১. UjrahTask-এ কে কে কাজ করতে পারবেন?': '1. Who can work on UjrahTask?',
    'যেকোনো সৎ ও পরিশ্রমী ব্যক্তি যার একটি সচল স্মার্টফোন বা কম্পিউটার এবং ইন্টারনেট সংযোগ রয়েছে, তিনি ফ্রিতে একাউন্ট খুলে কাজ করতে পারবেন।':
      'Anyone honest and hardworking with a working smartphone or computer and internet connection can open a free account and start working.',
    '২. আমি কি একাধিক অ্যাকাউন্ট খুলতে পারি?': '2. Can I open multiple accounts?',
    '<strong>না, সম্পূর্ণ নিষিদ্ধ।</strong> একজন ব্যক্তির জন্য কেবল ১টি অ্যাকাউন্ট অনুমোদিত। একই আইপি বা ডিভাইসে একাধিক অ্যাকাউন্ট খোলা হলে অ্যান্টি-ফ্রড সিস্টেমে সবগুলো অ্যাকাউন্ট ব্যান করা হবে।':
      '<strong>No, strictly prohibited.</strong> Only 1 account per person is allowed. Multiple accounts on the same IP or device will all be banned by our anti-fraud system.',
    '৩. ভিপিএন (VPN) বা প্রক্সি ব্যবহার করে কাজ করা যাবে?': '3. Can I use a VPN or proxy while working?',
    '<strong>কখনোই নয়।</strong> ভিপিএন, প্রক্সি, টর ব্রাউজার বা অটোমেশন স্ক্রিপ্টের ব্যবহার আন্তর্জাতিক নেটওয়ার্ক এবং আমাদের নীতিমালায় কঠোরভাবে নিষিদ্ধ। এমন কার্যকলাপের প্রমাণ মিললে কোনো নোটিশ ছাড়াই অ্যাকাউন্ট স্থায়ীভাবে ব্যান হবে।':
      '<strong>Never.</strong> Using VPNs, proxies, Tor browser, or automation scripts is strictly prohibited. Violation results in an immediate permanent ban without notice.',
    'পারিশ্রমিক ও উত্তোলন সংক্রান্ত': 'Payments & Withdrawals',
    '৪. সর্বনিম্ন কত টাকা হলে উইথড্র করা যায়?': '4. What is the minimum withdrawal amount?',
    'আপনার ব্যালেন্সে ভেরিফাইড উপায়ে সর্বনিম্ন <strong>৳ ৫০.০০</strong> জমা হলেই আপনি টাকা তোলার রিকোয়েস্ট পাঠাতে পারবেন।':
      'You can request a withdrawal as soon as your verified balance reaches <strong>৳ 50.00</strong>.',
    '৫. টাকা তোলার কী কী মাধ্যম রয়েছে?': '5. What withdrawal methods are supported?',
    'আমরা বাংলাদেশের বহুল ব্যবহৃত মোবাইল ফাইন্যান্সিয়াল মাধ্যম—<strong>বিকাশ (bKash)</strong>, <strong>নগদ (Nagad)</strong> এবং <strong>রকেট (Rocket)</strong>-এর মাধ্যমে সরাসরি পারিশ্রমিক পরিশোধ করি।':
      'We pay directly via Bangladesh’s popular mobile financial services: <strong>bKash</strong>, <strong>Nagad</strong>, and <strong>Rocket</strong>.',
    '৬. কাজ সম্পন্ন করার পর ব্যালেন্স যোগ হতে ৭ থেকে ১৪ দিন সময় কেন লাগতে পারে?':
      '6. Why can it take 7 to 14 days for balance to be credited?',
    'আমাদের কাজগুলো বিভিন্ন আন্তর্জাতিক অফারওয়াল (যেমন Lootably, CPX Research) এবং প্রত্যক্ষ বিজ্ঞাপক কর্তৃক স্পনসরকৃত। বিজ্ঞাপকরা নিশ্চিত করেন যে কাজটি কোনো ফেক স্ক্রিপ্ট বা বট ছাড়াই সম্পন্ন হয়েছে। আন্তর্জাতিক নেটওয়ার্কের ভেরিফিকেশন সাইকেল ও চার্জব্যাক ট্র্যাকিংয়ের জন্য ৭–১৪ দিন পর্যালোচনায় থাকে। যাচাই শেষ হওয়া মাত্রই তা উত্তোলনের উপযুক্ত হয়।':
      'Our tasks are sponsored by global offerwalls (like Lootably, CPX Research) and direct advertisers who verify work is genuine. A 7–14 day review cycle prevents chargebacks and fraud; once verified, funds become withdrawable.',
    'অফারওয়াল ও টাস্ক পার্টনার্স সংক্রান্ত': 'Offerwalls & Task Partners',
    '৭. CPX Research বা Lootably অফার কবে চালু হবে এবং কীভাবে ক্রেডিট হয়?':
      '7. When will CPX Research or Lootably launch and how are rewards credited?',
    'আমরা Lootably ও CPX Research এর সাথে পার্টনারশিপের জন্য আবেদন প্রক্রিয়ায় আছি; চূড়ান্ত অনুমোদন পাওয়ার পর সার্ভিস চালু হবে। চালুর পর সার্ভার-টু-সার্ভার (S2S) পোস্টব্যাকের মাধ্যমে স্বয়ংক্রিয়ভাবে ব্যালেন্স ক্রেডিট হবে।':
      'We are in the partnership approval process with Lootably and CPX Research. Once approved, rewards will credit automatically via server-to-server (S2S) postbacks.',
    '৮. বিজ্ঞাপক যদি কাজটি বাতিল (Chargeback / Reject) করে তবে কী হবে?':
      '8. What happens if an advertiser rejects or charges back a task?',
    'বিজ্ঞাপক কোনো কাজকে অসম্পূর্ণ, ডুপ্লিকেট বা ভিপিএন জনিত জালিয়াতি হিসেবে চিহ্নিত করলে উক্ত কাজের কমিশন তারা বাতিল করে দেয়। তাই সততার সাথে সঠিক তথ্য দিয়ে কাজ সম্পন্ন করা আবশ্যক।':
      'If an advertiser flags a submission as incomplete, duplicate, or fraudulent (e.g. VPN), the commission is canceled. Always complete tasks honestly with accurate information.',
    'শরিয়াহ ও নৈতিক পলিসি': 'Shariah & Ethical Policy',
    '৯. UjrahTask কী ধরণের কাজকে নিষিদ্ধ মনে করে?': '9. What types of tasks are prohibited on UjrahTask?',
    'আমাদের প্ল্যাটফর্মে ক্যাসিনো, অনলাইন বেটিং/জুয়া, সুদী ইনভেস্টমেন্ট স্কিম, ক্রিপ্টো স্পেকুলেশন কিংবা অশালীন কনটেন্ট সংক্রান্ত কোনো অফার অনুমোদন দেওয়া হয় না। আমরা কেবল শিক্ষণীয়, গঠনমূলক ও আইনসঙ্গত কাজ সরবরাহ করি।':
      'Casino, online betting/gambling, interest-based schemes, crypto speculation, or indecent content are strictly banned. We only allow educational, constructive, and lawful tasks.',
    '১০. কোনো সমস্যা হলে আমি কীভাবে সহায়তা পাব?': '10. How can I get support if I face an issue?',
    'যেকোনো প্রশ্নের জন্য আমাদের <a href="contact.html" class="text-emerald">যোগাযোগ পেইজে</a> মেসেজ পাঠান অথবা সরাসরি <a href="mailto:sanjibsarker9250@gmail.com" class="text-emerald">sanjibsarker9250@gmail.com</a>-এ ইমেইল করুন। আমাদের সাপোর্ট টিম ২৪-৪৮ ঘণ্টার মধ্যে উত্তর দিয়ে থাকে।':
      'Send a message on our <a href="contact.html" class="text-emerald">Contact page</a> or email <a href="mailto:sanjibsarker9250@gmail.com" class="text-emerald">sanjibsarker9250@gmail.com</a>. Our support team replies within 24–48 hours.',

    // Contact Page
    'আমাদের সাথে <span class="gradient-text">যোগাযোগ করুন</span>': 'Contact <span class="gradient-text">Us</span>',
    'যেকোনো প্রশ্ন, পেমেন্ট জিজ্ঞাসা কিংবা পার্টনারশিপ অনুসন্ধানে আমাদের সাথে যোগাযোগ করুন।':
      'Reach out to us for any questions, payout inquiries, or partnership requests.',
    'মালিক ও প্রকাশক তথ্য': 'Owner & Publisher Info',
    'অপারেশনাল অফিস': 'Operational Office',
    'হাউজ ১৪, রোড ৫, ব্লক সি<br>মিরপুর-১০, ঢাকা-১২১৬, বাংলাদেশ': 'House 14, Road 5, Block C<br>Mirpur-10, Dhaka-1216, Bangladesh',
    'ইমেইল সাপোর্ট': 'Email Support',
    'হেল্পলাইন ও হোয়াটসঅ্যাপ': 'Helpline & WhatsApp',
    'রেসপন্স টাইম': 'Response Time',
    'সাধারণত ২৪ থেকে ৪৮ কর্মঘণ্টার মধ্যে প্রতিটি ইমেইল ও বার্তার উত্তর দেওয়া হয়।':
      'We typically respond to all emails and messages within 24 to 48 business hours.',
    'মেসেজ পাঠান': 'Send Message',
    '<strong>সঞ্জীব সরকার (Sanjib Sarker)</strong><br>ব্যক্তিমালিকানাধীন ডিজিটাল পাবলিশার<br><span style="font-size: 0.8rem; color: var(--text-dim);">e-TIN Ref: 749215839211 (কর অঞ্চল ১১, ঢাকা)</span>':
      '<strong>Sanjib Sarker</strong><br>Sole Proprietorship Digital Publisher<br><span style="font-size: 0.8rem; color: var(--text-dim);">e-TIN Ref: 749215839211 (Tax Zone 11, Dhaka)</span>',
    '+৮৮০ ১৭১২-৮৯৪৫২১<br><span style="font-size: 0.8rem; color: var(--text-dim);">শনিবার - বৃহস্পতিবার (সকাল ১০টা - সন্ধ্যা ৭টা)</span>':
      '+880 1712-894521<br><span style="font-size: 0.8rem; color: var(--text-dim);">Saturday - Thursday (10:00 AM - 7:00 PM)</span>',
    '+৮৮০ ১৩৩৬৪ ১০৫৮৪<br><span style="font-size: 0.8rem; color: var(--text-dim);">শনিবার - বৃহস্পতিবার (সকাল ১০টা - সন্ধ্যা ৭টা)</span>':
      '+880 13364 10584<br><span style="font-size: 0.8rem; color: var(--text-dim);">Saturday - Thursday (10:00 AM - 7:00 PM)</span>',
    'বার্তা পাঠান': 'Send a Message',
    'আপনার পূর্ণ নাম:': 'Your Full Name:',
    'আপনার ইমেইল ঠিকানা:': 'Your Email Address:',
    'মেসেজের বিষয় (Subject):': 'Subject:',
    'আপনার বার্তা বিস্তারিত লিখুন:': 'Write your message in detail:',
    '<strong>দ্রুত সহায়তার জন্য:</strong> আপনার মেসেজে রেজিস্ট্রেশন করা ইমেইল এবং সম্পর্কিত টাস্ক আইডি উল্লেখ করতে ভুলবেন না।':
      '<strong>For Faster Support:</strong> Please include your registered email and relevant Task ID in your message.',
    'টাস্ক ভেরিফিকেশন ও পোস্টব্যাক সম্পর্কিত': 'Task Verification & Postback Related',
    'পেমেন্ট ও উইথড্র হোল্ড জিজ্ঞাসা': 'Payment & Withdrawal Hold Inquiry',
    'বিজ্ঞাপক / অফারওয়াল পার্টনারশিপ': 'Advertiser / Offerwall Partnership',
    'অন্যান্য সাধারণ প্রশ্ন': 'Other General Questions',

    'সাধারণ জিজ্ঞাসা ও <span class="gradient-text">উত্তর (FAQ)</span>': 'Frequently Asked <span class="gradient-text">Questions (FAQ)</span>',
    'যোগাযোগ ও <span class="gradient-text">সাপোর্ট</span>': 'Contact & <span class="gradient-text">Support</span>',
    'ব্যবহারের <span class="gradient-text">শর্তাবলী</span>': 'Terms of <span class="gradient-text">Service</span>',
    'ব্যবহারের <span class="gradient-text">শর্তাবলী ও নিয়মাবলী</span>': 'Terms of <span class="gradient-text">Service & Rules</span>',
    'UjrahTask প্ল্যাটফর্ম ব্যবহারের পূর্বে নিয়মাবলী মনোযোগ সহকারে পড়ুন।':
      'Please read the terms and rules carefully before using the UjrahTask platform.',
    '<strong>সর্বশেষ আপডেট:</strong> ১৮ অক্টোবর, ২০২৬': '<strong>Last Updated:</strong> October 18, 2026',
    'UjrahTask (www.ujrahtask.dev.cv) ব্যবহারের মাধ্যমে আপনি নিম্নলিখিত শর্তাবলী এবং নিয়মাবলীর সাথে সম্পূর্ণরূপে সম্মতি জ্ঞাপন করছেন।':
      'By using UjrahTask (www.ujrahtask.dev.cv), you fully agree to the following terms and conditions.',
    '১. একাউন্ট ও যোগ্যতা': '1. Account & Eligibility',
    'ব্যবহারকারীকে অবশ্যই প্রকৃত ব্যক্তি হতে হবে। একজন ব্যক্তির জন্য কেবল <strong>একটিমাত্র একাউন্ট</strong> অনুমোদিত।':
      'Users must be real individuals. Only <strong>one account</strong> per person is permitted.',
    'একই ডিভাইস, আইপি (IP) বা পরিবারের সদস্যদের নামে একাধিক একাউন্ট খুলে কাজ করার চেষ্টা করা সম্পূর্ণ নিষিদ্ধ।':
      'Creating or operating multiple accounts on the same device, IP, or under family members’ names is strictly prohibited.',
    'নিবন্ধন করার সময় সঠিক নাম, সক্রিয় মোবাইল নম্বর (বিকাশ/নগদ) ও যোগাযোগের তথ্য প্রদান করতে হবে।':
      'You must provide your accurate name, active mobile number (bKash/Nagad), and contact details during registration.',
    '২. নিষিদ্ধ কার্যকলাপ ও অ্যান্টি-ফ্রড নীতি': '2. Prohibited Activities & Anti-Fraud Policy',
    '<strong>কঠোর সতর্কতা:</strong> কোনো প্রকার ভিপিএন (VPN), প্রক্সি (Proxy), টর ব্রাউজার (TOR), ইমুলেটর বা অটোমেশন স্ক্রিপ্ট ব্যবহার করা কঠোরভাবে নিষিদ্ধ।':
      '<strong>Strict Warning:</strong> Using any VPN, Proxy, TOR browser, emulator, or automation script is strictly prohibited.',
    'নিম্নলিখিত কার্যকলাপ চিহ্নিত হলে একাউন্টটি কোনো নোটিশ ছাড়াই সাথে সাথে স্থায়ীভাবে ব্যান করা হবে এবং সমস্ত ব্যালেন্স বাতিল হবে:':
      'If any of the following activities are detected, your account will be permanently banned immediately without notice and all balances forfeited:',
    'ভুয়া স্ক্রিনশট, এডিটেড ছবি বা অন্যের প্রমাণ নিজের বলে জমা দেওয়া।':
      'Submitting fake screenshots, edited images, or someone else’s proof as your own.',
    'কোনো টাস্ক সম্পন্ন না করেই সাবমিট বাটন ক্লিক করে প্রতারণামূলক প্রুফ দাখিল করা।':
      'Clicking submit without completing a task or submitting fraudulent proof.',
    'বট, স্বয়ংক্রিয় ব্রাউজার টুলস বা ক্লিকফার্মের মাধ্যমে টাস্ক করা।':
      'Completing tasks using bots, automated browser tools, or click farms.',
    'ইনসেন্টিভাইজড বা ফেক অ্যাপ রিভিউ দেওয়া যা থার্ড-পার্টি প্ল্যাটফর্মের নিয়মের পরিপন্থী।':
      'Posting incentivized or fake app reviews that violate third-party platform policies.',
    '৩. অফারওয়াল (Offerwall) ও পোস্টব্যাক নিয়মাবলী': '3. Offerwall & Postback Rules',
    'আমাদের প্ল্যাটফর্মে সরাসরি মাইক্রোটাস্কের পাশাপাশি শীর্ষস্থানীয় আন্তর্জাতিক অফারওয়াল প্রোভাইডারদের (যেমন: <strong>Lootably, CPX Research</strong>) সার্ভিসসমূহ ইন্টিগ্রেশন প্রক্রিয়াধীন রয়েছে এবং নেটওয়ার্কের চূড়ান্ত অনুমোদনের পর উন্মুক্ত করা হবে।':
      'Alongside direct microtasks, services from leading global offerwall providers (such as <strong>Lootably, CPX Research</strong>) are under integration and will launch upon final network approval.',
    'পার্টনার সার্ভার থেকে সার্ভার-টু-সার্ভার (S2S) পোস্টব্যাকের মাধ্যমে কাজ সম্পন্ন হওয়ার নিশ্চিত তথ্য পাওয়ার পরই ব্যালেন্সে ক্রেডিট যুক্ত হবে।':
      'Rewards are credited to your balance only after confirmed completion via server-to-server (S2S) postback from the partner server.',
    '<strong>বিজ্ঞাপক চার্জব্যাক ও রিভার্সাল:</strong> যদি কোনো বিজ্ঞাপক জালিয়াতি, অসম্পূর্ণ উত্তর বা ইনভ্যালিড ট্রাফিকের কারণে অফারটি বাতিল করে, তবে উক্ত অফারের ব্যালেন্স স্বয়ংক্রিয়ভাবে অ্যাকাউন্ট থেকে কেটে নেওয়া হবে।':
      '<strong>Advertiser Chargeback & Reversal:</strong> If an advertiser cancels an offer due to fraud, incomplete responses, or invalid traffic, the corresponding reward will be automatically deducted.',
    '৪. টাস্ক যাচাইকরণ ও ৭-১৪ দিন হোল্ড পলিসি': '4. Task Verification & 7–14 Day Hold Policy',
    '<strong>যাচাইকরণ প্রক্রিয়া:</strong> জমা দেওয়া প্রতিটি কাজের প্রমাণপত্র বিজ্ঞাপক ও নেটওয়ার্ক দ্বারা ম্যানুয়ালি ও সিস্টেমের মাধ্যমে পরীক্ষা করা হয়।':
      '<strong>Verification Process:</strong> Every submitted task proof is reviewed manually and systematically by advertisers and networks.',
    '<strong>৭-১৪ দিন হোল্ড পিরিয়ড:</strong> বিজ্ঞাপকের কোয়ালিটি অডিট ও ট্র্যাকিং চার্জব্যাক রোধে পেমেন্ট অনুমোদনের জন্য <strong>৭ থেকে ১৪ দিন পর্যন্ত হোল্ড</strong> থাকতে পারে।':
      '<strong>7–14 Day Hold Period:</strong> Payment approval may be subject to a <strong>7 to 14 day hold</strong> for advertiser quality audits and chargeback prevention.',
    '<strong>উইথড্র সীমা ও মাধ্যম:</strong> ব্যালেন্সে ন্যূনতম <strong>৳ ৫০.০০</strong> জমলে তা বিকাশ, নগদ বা রকেটে উত্তোলনের আবেদন করা যায়।':
      '<strong>Withdrawal Limit & Methods:</strong> Once your balance reaches at least <strong>৳ 50.00</strong>, you can request a withdrawal via bKash, Nagad, or Rocket.',
    '৫. শরিয়াহ ও নৈতিক কাজের অঙ্গীকার': '5. Shariah & Ethical Work Commitment',
    'আমরা ইসলামী শরিয়াহ ও নৈতিক ব্যবসার মূলনীতি অনুসরণ করে পরিচালিত হই। জুয়া, বাজি, ক্যাসিনো, সুদ কিংবা অশালীন কোনো কার্যকলাপ এই প্ল্যাটফর্মে নিষিদ্ধ।':
      'We operate in accordance with Islamic Shariah and ethical business principles. Gambling, betting, casinos, interest, or indecent activities are strictly prohibited.',
    '৬. প্রাতিষ্ঠানিক পরিচয় ও বিরোধ নিষ্পত্তি': '6. Business Identity & Dispute Resolution',
    '<strong>প্ল্যাটফর্ম:</strong> UjrahTask Digital Platform': '<strong>Platform:</strong> UjrahTask Digital Platform',
    '<strong>মালিক ও প্রকাশক:</strong> সঞ্জীব সরকার (Sanjib Sarker), একক ডিজিটাল প্রকাশক (e-TIN Ref: 749215839211, কর অঞ্চল ১১, ঢাকা)':
      '<strong>Owner & Publisher:</strong> Sanjib Sarker, Sole Digital Publisher (e-TIN Ref: 749215839211, Tax Zone 11, Dhaka)',
    '<strong>অপারেশনাল অফিস:</strong> হাউজ ১৪, রোড ৫, ব্লক সি, মিরপুর-১০, ঢাকা-১২১৬, বাংলাদেশ।':
      '<strong>Operational Office:</strong> House 14, Road 5, Block C, Mirpur-10, Dhaka-1216, Bangladesh.',
    'যেকোনো বিরোধ, অনুসন্ধান বা আইনি যোগাযোগের জন্য ইমেইল করুন: <a href="mailto:sanjibsarker9250@gmail.com" class="text-emerald">sanjibsarker9250@gmail.com</a>।':
      'For any disputes, inquiries, or legal correspondence, please email: <a href="mailto:sanjibsarker9250@gmail.com" class="text-emerald">sanjibsarker9250@gmail.com</a>.',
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
    'সার্ভে ওয়াল লোড হচ্ছে...': 'Loading survey wall...',
    'সার্ভে ওয়ালে অংশ নিতে লগইন প্রয়োজন': 'Login Required to Access Survey Wall',
    'CPX Research সার্ভে সম্পন্ন করে সঠিক পয়েন্ট ও অর্জিত অর্থ পাওয়ার জন্য আপনার ভেরিফাইড অ্যাকাউন্টে লগইন থাকা আবশ্যক।':
      'You must be logged into your verified account to complete CPX Research surveys and receive your earned rewards.',
    'লগইন করে সার্ভে শুরু করুন': 'Login to Start Surveys',
    'লগইন প্রয়োজন': 'Login Required',
    'সার্ভে ওয়াল সুরক্ষিতভাবে লোড হচ্ছে...': 'Securely loading survey wall...'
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

    // Translate matching elements (skip dynamic containers owned by app.js)
    const selectors = 'h1, h2, h3, h4, p, a, button, span, label, li, option, strong, .hero-badge, .step-number, .partner-logo, .badge-info-box, .badge-warning-box, .hero-card-kicker, .hero-card-amount, .hero-card-sub, .cta-banner-title';
    document.querySelectorAll(selectors).forEach(el => {
      // Skip elements that contain other block/complex structure unless they are in TRANSLATIONS directly
      if (el.classList.contains('lang-btn')) return;
      if (el.closest('#nav-auth-actions, #tasks-container, #cpx-wall-render-area, #cpx-live-badge, #pt-schedule-grid')) return;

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
