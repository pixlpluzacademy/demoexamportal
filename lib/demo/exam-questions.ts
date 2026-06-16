// Demo-only question bank. All data is hardcoded and shipped to the client.
// In a real exam system, questions would be served from a secure backend so
// that correct answers are never exposed to the browser.

export type ExamCategory =
  | 'digital-marketing'
  | 'data-science-ai'
  | 'web-development'
  | 'cyber-security'

export type ExamOption = 'A' | 'B' | 'C' | 'D'

export type ExamQuestion = {
  id: string
  category: ExamCategory
  question: string
  options: {
    A: string
    B: string
    C: string
    D: string
  }
  correctOption: ExamOption
}

export const examCategories: { id: ExamCategory; name: string; description: string }[] = [
  {
    id: 'digital-marketing',
    name: 'Digital Marketing',
    description: 'SEO, SEM, social media, analytics and campaign strategy.',
  },
  {
    id: 'data-science-ai',
    name: 'Data Science and AI',
    description: 'Statistics, machine learning, data handling and AI concepts.',
  },
  {
    id: 'web-development',
    name: 'Web Development',
    description: 'HTML, CSS, JavaScript, frameworks and web fundamentals.',
  },
  {
    id: 'cyber-security',
    name: 'Cyber Security',
    description: 'Threats, cryptography, network defense and best practices.',
  },
]

export function getCategoryName(category: ExamCategory): string {
  return examCategories.find((c) => c.id === category)?.name ?? 'Exam'
}

// Small helper so the 50-question arrays below stay compact and readable.
function q(
  category: ExamCategory,
  index: number,
  question: string,
  A: string,
  B: string,
  C: string,
  D: string,
  correctOption: ExamOption,
): ExamQuestion {
  return {
    id: `${category}-${index + 1}`,
    category,
    question,
    options: { A, B, C, D },
    correctOption,
  }
}

/* ------------------------------- Digital Marketing ------------------------------- */
const digitalMarketing: ExamQuestion[] = [
  ['What does SEO stand for?', 'Search Engine Optimization', 'Search Engine Operation', 'Secure Engine Output', 'System Engine Order', 'A'],
  ['Which metric measures the percentage of users who click a link?', 'Bounce Rate', 'Click-Through Rate', 'Conversion Rate', 'Exit Rate', 'B'],
  ['What does CTR stand for?', 'Click-Through Rate', 'Cost To Reach', 'Customer Total Revenue', 'Click Tracking Report', 'A'],
  ['Which platform is primarily used for professional B2B marketing?', 'TikTok', 'Snapchat', 'LinkedIn', 'Pinterest', 'C'],
  ['What is "organic traffic"?', 'Paid ad visitors', 'Visitors from unpaid search results', 'Email subscribers', 'Bot traffic', 'B'],
  ['What does PPC stand for?', 'Pay Per Click', 'Price Per Customer', 'Page Performance Count', 'Paid Promotion Channel', 'A'],
  ['Google Ads operates mainly on which model?', 'Subscription', 'Auction-based bidding', 'Flat monthly fee', 'Commission only', 'B'],
  ['What is a "conversion" in marketing?', 'A page view', 'A completed desired action', 'A social like', 'An email open', 'B'],
  ['Which tool is used to analyze website traffic?', 'Photoshop', 'Google Analytics', 'Slack', 'Figma', 'B'],
  ['What does "bounce rate" measure?', 'Repeat purchases', 'Single-page sessions with no interaction', 'Total revenue', 'Ad spend', 'B'],
  ['What is a landing page?', 'The homepage only', 'A standalone page for a campaign', 'A 404 page', 'A checkout cart', 'B'],
  ['Which is a key element of email marketing success?', 'Long URLs', 'A compelling subject line', 'Large attachments', 'Hidden text', 'B'],
  ['What does CPM stand for?', 'Cost Per Mille (thousand impressions)', 'Clicks Per Minute', 'Cost Per Message', 'Customer Profit Margin', 'A'],
  ['What is "remarketing"?', 'Targeting new audiences', 'Re-engaging users who visited before', 'Deleting old ads', 'Increasing prices', 'B'],
  ['Which content format typically gets the most engagement on social media?', 'Plain text', 'Video', 'Long PDFs', 'Spreadsheets', 'B'],
  ['What is a "keyword" in SEO?', 'A password', 'A search term users type', 'An image tag', 'A backlink', 'B'],
  ['What does ROI stand for?', 'Return On Investment', 'Rate Of Interest', 'Reach Of Impressions', 'Revenue Of Industry', 'A'],
  ['What is a "call to action" (CTA)?', 'A phone number', 'A prompt encouraging a user action', 'A complaint form', 'A privacy policy', 'B'],
  ['Which is an example of a CTA?', '"Buy Now"', '"Lorem ipsum"', '"Copyright 2024"', '"Page 1 of 5"', 'A'],
  ['What is "content marketing"?', 'Buying ads only', 'Creating valuable content to attract customers', 'Sending spam', 'Cold calling', 'B'],
  ['What does "impression" mean in advertising?', 'A purchase', 'A single display of an ad', 'A refund', 'A review', 'B'],
  ['Which is a search engine?', 'Google', 'Excel', 'Zoom', 'Spotify', 'A'],
  ['What is "A/B testing"?', 'Comparing two versions to see which performs better', 'Testing antivirus', 'Backing up data', 'A coding language', 'A'],
  ['What is a "backlink"?', 'A link from another site to yours', 'A broken link', 'A menu item', 'A footer', 'A'],
  ['What does SERP stand for?', 'Search Engine Results Page', 'Social Engagement Rate Plan', 'Site Email Reply Protocol', 'Secure Edit Review Page', 'A'],
  ['Which metric indicates how many people saw your content?', 'Reach', 'Refund', 'Return', 'Rebound', 'A'],
  ['What is an "influencer" in marketing?', 'A government official', 'Someone with audience reach who promotes products', 'A software bug', 'A web server', 'B'],
  ['What is the main goal of a marketing funnel?', 'To lose customers', 'To guide prospects toward conversion', 'To delete leads', 'To increase costs', 'B'],
  ['Which is a top-of-funnel activity?', 'Awareness/brand content', 'Final purchase', 'Refund handling', 'Loyalty program', 'A'],
  ['What does "engagement rate" measure?', 'Server uptime', 'Audience interaction with content', 'Page load speed', 'Ad budget', 'B'],
  ['What is "social proof"?', 'Fake reviews', 'Evidence others value a product (reviews, testimonials)', 'A password', 'A logo', 'B'],
  ['Which platform uses hashtags most prominently?', 'Instagram/X', 'Email', 'Fax', 'Print newspaper', 'A'],
  ['What is "organic reach"?', 'Paid promotion reach', 'Unpaid audience that sees content', 'Bot views', 'Email bounces', 'B'],
  ['What does "lead" mean in marketing?', 'A metal', 'A potential customer', 'A web page', 'A bug', 'B'],
  ['What is "conversion rate optimization" (CRO)?', 'Improving the % of visitors who convert', 'Lowering prices', 'Buying followers', 'Deleting content', 'A'],
  ['Which is a paid advertising channel?', 'Google Ads', 'Wikipedia', 'A personal diary', 'A library card', 'A'],
  ['What is "retargeting" based on?', 'User browsing behavior', 'Random selection', 'Weather', 'Server logs only', 'A'],
  ['What does "CPC" stand for?', 'Cost Per Click', 'Customers Per Campaign', 'Content Per Channel', 'Clicks Per Customer', 'A'],
  ['What is the purpose of a meta description?', 'To summarize a page in search results', 'To store passwords', 'To run scripts', 'To block users', 'A'],
  ['What is "viral content"?', 'Content with a computer virus', 'Content shared rapidly and widely', 'Deleted content', 'Hidden content', 'B'],
  ['Which is an email marketing tool?', 'Mailchimp', 'Photoshop', 'AutoCAD', 'VLC', 'A'],
  ['What is "brand awareness"?', 'How well people recognize a brand', 'A coupon code', 'A refund policy', 'A server location', 'A'],
  ['What is "organic vs paid" mostly about?', 'Food types', 'Unpaid vs paid traffic/reach', 'CPU vs GPU', 'Light vs dark mode', 'B'],
  ['What does "funnel drop-off" indicate?', 'Users leaving before converting', 'Increased sales', 'New signups', 'Faster load times', 'A'],
  ['Which is a key KPI for paid ads?', 'ROAS (Return On Ad Spend)', 'CPU usage', 'Disk space', 'Font size', 'A'],
  ['What is "audience segmentation"?', 'Dividing audiences into targeted groups', 'Deleting users', 'Blocking ads', 'Encrypting data', 'A'],
  ['What is the benefit of mobile-friendly content?', 'Better experience and rankings on mobile', 'Slower pages', 'Higher bounce', 'Less reach', 'A'],
  ['What does "engagement" include?', 'Likes, comments, shares', 'Server reboots', 'Code commits', 'Refunds', 'A'],
  ['What is a "buyer persona"?', 'A fictional profile of an ideal customer', 'A real employee', 'A payment gateway', 'A web font', 'A'],
  ['What is the main goal of digital marketing overall?', 'To drive profitable customer action', 'To slow websites', 'To increase bounce rate', 'To hide products', 'A'],
].map((row, i) =>
  q('digital-marketing', i, row[0] as string, row[1] as string, row[2] as string, row[3] as string, row[4] as string, row[5] as ExamOption),
)

/* ------------------------------- Data Science and AI ------------------------------- */
const dataScienceAi: ExamQuestion[] = [
  ['What does "AI" stand for?', 'Automated Input', 'Artificial Intelligence', 'Applied Internet', 'Analog Interface', 'B'],
  ['Which is a supervised learning task?', 'Clustering', 'Classification', 'Dimensionality reduction', 'Association rules', 'B'],
  ['What is the target variable in supervised learning?', 'The label to predict', 'A random seed', 'The learning rate', 'The dataset name', 'A'],
  ['Which library is popular for data analysis in Python?', 'pandas', 'jQuery', 'Bootstrap', 'Express', 'A'],
  ['What is "overfitting"?', 'Model fits training data too closely, fails on new data', 'Model is too simple', 'Data is encrypted', 'Model trains too fast', 'A'],
  ['Which metric is used for classification accuracy?', 'Accuracy', 'RGB value', 'Bandwidth', 'Latency', 'A'],
  ['What is a "feature" in machine learning?', 'An input variable', 'A bug', 'A UI button', 'A server', 'A'],
  ['What is "unsupervised learning"?', 'Learning with labeled data', 'Learning patterns from unlabeled data', 'Manual coding', 'Hardware testing', 'B'],
  ['Which algorithm is used for clustering?', 'K-Means', 'Linear regression', 'Bubble sort', 'TCP', 'A'],
  ['What does "training a model" mean?', 'Adjusting parameters using data', 'Deleting data', 'Encrypting files', 'Drawing charts', 'A'],
  ['What is "regression" used to predict?', 'Continuous numeric values', 'Only categories', 'Passwords', 'Colors only', 'A'],
  ['Which is a deep learning structure?', 'Neural network', 'Spreadsheet', 'Hash table only', 'Linked list only', 'A'],
  ['What does "NLP" stand for in AI?', 'Natural Language Processing', 'Network Layer Protocol', 'New Logic Program', 'Node Link Path', 'A'],
  ['What is a "dataset"?', 'A collection of data', 'A type of CPU', 'A web browser', 'A monitor', 'A'],
  ['What is the purpose of a "test set"?', 'To evaluate model on unseen data', 'To train the model', 'To store passwords', 'To draw the UI', 'A'],
  ['Which is a common Python ML library?', 'scikit-learn', 'React', 'Laravel', 'Redis', 'A'],
  ['What is "data cleaning"?', 'Fixing or removing incorrect data', 'Deleting all data', 'Encrypting data', 'Drawing graphs', 'A'],
  ['What does a "confusion matrix" show?', 'Classification results breakdown', 'CPU temperature', 'Network speed', 'Disk usage', 'A'],
  ['What is "feature engineering"?', 'Creating useful input variables', 'Building hardware', 'Writing CSS', 'Hosting websites', 'A'],
  ['Which describes "big data"?', 'Large, complex datasets', 'A small text file', 'A single number', 'A CSS rule', 'A'],
  ['What is "supervised" vs "unsupervised" mainly about?', 'Labeled vs unlabeled data', 'Fast vs slow CPU', 'Online vs offline', 'Light vs dark', 'A'],
  ['What is a "neuron" in a neural network?', 'A basic computational unit', 'A database row', 'A web page', 'A keyboard key', 'A'],
  ['What does "epoch" mean in training?', 'One full pass over the training data', 'A type of GPU', 'A data column', 'A loss value', 'A'],
  ['Which is a measure of central tendency?', 'Mean', 'Variance', 'Range', 'Standard deviation', 'A'],
  ['What does "variance" measure?', 'Spread of data', 'The average', 'The maximum', 'The label', 'A'],
  ['What is "correlation"?', 'A statistical relationship between variables', 'A causation guarantee', 'A type of plot', 'A model name', 'A'],
  ['Which chart is best for showing distribution?', 'Histogram', 'Pie chart of one item', 'Single dot', 'Blank canvas', 'A'],
  ['What is "gradient descent"?', 'An optimization algorithm to minimize loss', 'A data format', 'A web server', 'A chart type', 'A'],
  ['What is a "label" in supervised learning?', 'The known correct output', 'A random number', 'A CSS class', 'A file name', 'A'],
  ['What does "model accuracy" near 50% on binary tasks often suggest?', 'Performance close to random guessing', 'Perfect model', 'No data', 'Encryption error', 'A'],
  ['What is "cross-validation" used for?', 'Robustly estimating model performance', 'Encrypting data', 'Styling charts', 'Hosting models', 'A'],
  ['Which is a type of neural network for images?', 'Convolutional Neural Network (CNN)', 'SQL', 'HTML', 'CSV', 'A'],
  ['What is "reinforcement learning"?', 'Learning via rewards and penalties', 'Reading CSV files', 'Drawing UIs', 'Encrypting data', 'A'],
  ['What does "outlier" mean?', 'A data point far from others', 'The mean', 'A label', 'A column header', 'A'],
  ['What is "normalization" of data?', 'Scaling values to a common range', 'Deleting rows', 'Adding noise', 'Encrypting data', 'A'],
  ['Which language is most associated with data science?', 'Python', 'PHP', 'Swift', 'Kotlin', 'A'],
  ['What is a "decision tree"?', 'A model that splits data by rules', 'A real tree', 'A network cable', 'A CSS grid', 'A'],
  ['What is "precision" in classification?', 'TP / (TP + FP)', 'Total rows', 'The mean', 'Server uptime', 'A'],
  ['What is "recall" in classification?', 'TP / (TP + FN)', 'The variance', 'CPU usage', 'A chart', 'A'],
  ['What does "bias" in a model refer to?', 'Systematic error from wrong assumptions', 'A random seed', 'A column name', 'A GPU type', 'A'],
  ['What is a "hyperparameter"?', 'A setting chosen before training', 'A data row', 'A learned weight', 'A file path', 'A'],
  ['What is "ensemble learning"?', 'Combining multiple models', 'Using one model only', 'Deleting models', 'Drawing charts', 'A'],
  ['What is "Random Forest"?', 'An ensemble of decision trees', 'A single neuron', 'A SQL query', 'A web framework', 'A'],
  ['What is the role of an "activation function"?', 'Introduce non-linearity in neural networks', 'Store data', 'Render HTML', 'Manage memory', 'A'],
  ['What does "data labeling" produce?', 'Annotated training examples', 'Encrypted files', 'Random noise', 'Web pages', 'A'],
  ['What is "dimensionality reduction"?', 'Reducing number of features (e.g., PCA)', 'Adding more rows', 'Encrypting data', 'Styling charts', 'A'],
  ['What is "PCA"?', 'Principal Component Analysis', 'Public Cloud Access', 'Python Code Audit', 'Primary Color Adjust', 'A'],
  ['What is a "loss function"?', 'A measure of prediction error', 'A data file', 'A web page', 'A CPU core', 'A'],
  ['What is "inference" in ML?', 'Using a trained model to make predictions', 'Training a model', 'Cleaning data', 'Hosting a website', 'A'],
  ['Which best describes "generative AI"?', 'Models that create new content', 'Models that only delete data', 'A spreadsheet', 'A firewall', 'A'],
].map((row, i) =>
  q('data-science-ai', i, row[0] as string, row[1] as string, row[2] as string, row[3] as string, row[4] as string, row[5] as ExamOption),
)

/* ------------------------------- Web Development ------------------------------- */
const webDevelopment: ExamQuestion[] = [
  ['What does HTML stand for?', 'HyperText Markup Language', 'High Tech Modern Language', 'Home Tool Markup Language', 'Hyperlink Text Mode Language', 'A'],
  ['Which tag creates a hyperlink in HTML?', '<link>', '<a>', '<href>', '<url>', 'B'],
  ['What does CSS stand for?', 'Cascading Style Sheets', 'Computer Style System', 'Creative Style Syntax', 'Coded Style Source', 'A'],
  ['Which CSS property changes text color?', 'font-color', 'color', 'text-style', 'foreground', 'B'],
  ['Which language adds interactivity to web pages?', 'JavaScript', 'HTML', 'CSS', 'SQL', 'A'],
  ['Which tag is used for the largest heading?', '<h6>', '<head>', '<h1>', '<heading>', 'C'],
  ['What does the <img> tag require for accessibility?', 'href', 'alt', 'src only', 'class', 'B'],
  ['Which symbol starts an id selector in CSS?', '.', '#', '*', '@', 'B'],
  ['Which symbol starts a class selector in CSS?', '.', '#', '&', '$', 'A'],
  ['What is the DOM?', 'Document Object Model', 'Data Output Module', 'Domain Order Map', 'Display Object Mode', 'A'],
  ['Which method selects an element by id in JS?', 'document.getElementById', 'document.find', 'document.query', 'document.idGet', 'A'],
  ['Which keyword declares a block-scoped variable in JS?', 'var', 'let', 'def', 'dim', 'B'],
  ['What does "responsive design" mean?', 'Layout adapts to screen sizes', 'Faster servers', 'More colors', 'Bigger fonts only', 'A'],
  ['Which HTTP method is typically used to retrieve data?', 'GET', 'DELETE', 'PUT', 'PATCH', 'A'],
  ['Which HTTP method submits data to create a resource?', 'GET', 'POST', 'HEAD', 'OPTIONS', 'B'],
  ['What does API stand for?', 'Application Programming Interface', 'Applied Program Input', 'Auto Page Index', 'App Process Identifier', 'A'],
  ['Which is a JavaScript framework/library?', 'React', 'MySQL', 'Apache', 'Photoshop', 'A'],
  ['What does CSS "flexbox" help with?', 'One-dimensional layouts', 'Database queries', 'Encryption', 'Image editing', 'A'],
  ['Which unit is relative to the root font size in CSS?', 'px', 'rem', 'cm', 'pt', 'B'],
  ['What is the correct file extension for a JavaScript file?', '.js', '.java', '.css', '.html', 'A'],
  ['Which tag defines a list item?', '<li>', '<ul>', '<list>', '<item>', 'A'],
  ['What does JSON stand for?', 'JavaScript Object Notation', 'Java Source Open Network', 'Joined Standard Object Name', 'JavaScript Online Node', 'A'],
  ['Which HTTP status code means "Not Found"?', '200', '301', '404', '500', 'C'],
  ['Which HTTP status code means "OK"?', '200', '404', '403', '500', 'A'],
  ['What is the purpose of the <head> element?', 'Holds metadata and links', 'Displays main content', 'Creates buttons', 'Adds footers', 'A'],
  ['Which attribute makes an input required in HTML?', 'must', 'required', 'mandatory', 'validate', 'B'],
  ['Which CSS property controls spacing inside an element?', 'margin', 'padding', 'border', 'gap', 'B'],
  ['Which CSS property controls spacing outside an element?', 'padding', 'margin', 'inset', 'fill', 'B'],
  ['What does "===" do in JavaScript?', 'Strict equality (value and type)', 'Assignment', 'Loose equality', 'Not equal', 'A'],
  ['Which method adds an element to the end of a JS array?', 'push()', 'pop()', 'shift()', 'slice()', 'A'],
  ['What is a "callback function"?', 'A function passed to another function', 'A CSS rule', 'A database', 'An image', 'A'],
  ['Which is used to style multiple elements with the same class?', 'Class selector', 'ID selector', 'Tag name only', 'Inline only', 'A'],
  ['What does "git" primarily do?', 'Version control', 'Image editing', 'Hosting only', 'Encryption only', 'A'],
  ['Which command stages changes in git?', 'git add', 'git push', 'git clone', 'git log', 'A'],
  ['What is "Node.js"?', 'A JavaScript runtime for servers', 'A CSS framework', 'A database', 'A browser', 'A'],
  ['Which protocol is secure for web traffic?', 'HTTP', 'HTTPS', 'FTP', 'SMTP', 'B'],
  ['What does a CDN do?', 'Delivers content from servers near users', 'Edits photos', 'Stores passwords', 'Compiles code', 'A'],
  ['Which CSS layout is two-dimensional?', 'Grid', 'Float only', 'Inline', 'Clear', 'A'],
  ['What does "responsive" media query use?', '@media', '@import only', '@font', '@page', 'A'],
  ['Which tag embeds JavaScript in HTML?', '<script>', '<js>', '<code>', '<javascript>', 'A'],
  ['What is the virtual DOM associated with?', 'React', 'MySQL', 'Apache', 'Linux', 'A'],
  ['Which keyword defines a constant in JS?', 'const', 'let', 'static', 'final', 'A'],
  ['What does CRUD stand for?', 'Create, Read, Update, Delete', 'Copy, Run, Undo, Deploy', 'Cache, Route, Use, Debug', 'Click, Reload, Upload, Download', 'A'],
  ['Which is a frontend framework?', 'Vue', 'PostgreSQL', 'Nginx', 'Redis', 'A'],
  ['What is "localStorage" used for?', 'Storing data in the browser', 'Server databases', 'Encrypting files', 'Sending emails', 'A'],
  ['Which method converts a JS object to a JSON string?', 'JSON.stringify', 'JSON.parse', 'toString only', 'JSON.read', 'A'],
  ['Which method parses a JSON string into an object?', 'JSON.parse', 'JSON.stringify', 'parseInt', 'eval only', 'A'],
  ['What does a 500 HTTP status code indicate?', 'Server error', 'Success', 'Redirect', 'Not modified', 'A'],
  ['Which CSS value centers items along the main axis in flexbox?', 'justify-content: center', 'text-align: middle', 'align: center', 'float: center', 'A'],
  ['What is "semantic HTML"?', 'Tags that describe meaning (e.g., <header>)', 'Random divs only', 'Inline styles', 'Minified code', 'A'],
].map((row, i) =>
  q('web-development', i, row[0] as string, row[1] as string, row[2] as string, row[3] as string, row[4] as string, row[5] as ExamOption),
)

/* ------------------------------- Cyber Security ------------------------------- */
const cyberSecurity: ExamQuestion[] = [
  ['What does "phishing" refer to?', 'Catching fish', 'Tricking users into revealing info', 'Encrypting files', 'Speeding up networks', 'B'],
  ['What is a "firewall"?', 'A network security barrier', 'A type of virus', 'A password manager', 'A backup tool', 'A'],
  ['What does "malware" mean?', 'Malicious software', 'A hardware tool', 'A safe program', 'A web browser', 'A'],
  ['What is "two-factor authentication" (2FA)?', 'Using two verification methods', 'Two passwords reused', 'Two usernames', 'Two browsers', 'A'],
  ['What does "encryption" do?', 'Converts data into unreadable form', 'Deletes data', 'Speeds up CPU', 'Compresses images only', 'A'],
  ['What is a "strong password" characteristic?', 'Long with mixed characters', 'Just "123456"', 'Your name', 'A single letter', 'A'],
  ['What is "ransomware"?', 'Malware that locks data for ransom', 'A backup tool', 'A firewall', 'An antivirus', 'A'],
  ['What does VPN stand for?', 'Virtual Private Network', 'Very Personal Node', 'Verified Public Name', 'Virtual Proxy Node', 'A'],
  ['What is "social engineering"?', 'Manipulating people to gain access', 'Building bridges', 'Coding websites', 'Network cabling', 'A'],
  ['What is a "brute-force attack"?', 'Trying many passwords until one works', 'Physical theft', 'A firewall rule', 'A backup', 'A'],
  ['What does "HTTPS" provide over HTTP?', 'Encrypted communication', 'Faster ads', 'More cookies', 'Bigger images', 'A'],
  ['What is a "vulnerability"?', 'A weakness that can be exploited', 'A strong password', 'A backup', 'A firewall', 'A'],
  ['What is "antivirus" software for?', 'Detecting and removing malware', 'Editing photos', 'Hosting websites', 'Sending email', 'A'],
  ['What is a "DDoS" attack?', 'Overwhelming a service with traffic', 'Stealing a laptop', 'Encrypting files', 'A backup process', 'A'],
  ['What does "authentication" verify?', 'Who a user is', 'Network speed', 'Disk space', 'Screen size', 'A'],
  ['What does "authorization" determine?', 'What a user is allowed to do', 'The user identity', 'CPU temperature', 'Font size', 'A'],
  ['What is a "zero-day" vulnerability?', 'A flaw unknown to the vendor with no patch', 'A daily backup', 'A strong password', 'A firewall rule', 'A'],
  ['What is "spyware"?', 'Software that secretly collects info', 'A firewall', 'A backup tool', 'A browser', 'A'],
  ['What is the principle of "least privilege"?', 'Give minimum access needed', 'Give everyone admin', 'Disable all access', 'Share all passwords', 'A'],
  ['What is a "patch"?', 'An update fixing security flaws', 'A new virus', 'A password', 'A network cable', 'A'],
  ['What is "multi-factor authentication" based on?', 'Something you know/have/are', 'Only a username', 'Browser type', 'IP address only', 'A'],
  ['What is a "trojan" in security?', 'Malware disguised as legitimate software', 'A firewall', 'A backup', 'A VPN', 'A'],
  ['What is "data breach"?', 'Unauthorized access to sensitive data', 'A scheduled backup', 'A software update', 'A strong password', 'A'],
  ['What is "SSL/TLS" used for?', 'Securing data in transit', 'Editing video', 'Compiling code', 'Printing files', 'A'],
  ['What is a "keylogger"?', 'Software that records keystrokes', 'A backup tool', 'A firewall', 'A VPN', 'A'],
  ['What should you do with suspicious email links?', 'Avoid clicking them', 'Click immediately', 'Forward to everyone', 'Reply with password', 'A'],
  ['What is "endpoint security"?', 'Protecting devices like laptops/phones', 'Network cabling', 'Photo editing', 'Web hosting', 'A'],
  ['What is a "hash function" used for?', 'Producing a fixed-size fingerprint of data', 'Encrypting reversibly only', 'Compressing video', 'Drawing UIs', 'A'],
  ['What is "MFA" an abbreviation of?', 'Multi-Factor Authentication', 'Most Frequent Access', 'Main Firewall Agent', 'Managed File Archive', 'A'],
  ['What is a "security audit"?', 'A review of security controls', 'A backup', 'A virus', 'A password', 'A'],
  ['What is "spoofing"?', 'Faking identity/source to deceive', 'Encrypting files', 'Backing up data', 'Compressing images', 'A'],
  ['What is the safest action for unused accounts?', 'Disable or delete them', 'Share the password', 'Leave them open', 'Reuse passwords', 'A'],
  ['What is "penetration testing"?', 'Authorized simulated attacks to find flaws', 'A real attack for theft', 'A backup process', 'A firewall', 'A'],
  ['What does "confidentiality" in the CIA triad mean?', 'Keeping data private', 'Ensuring uptime', 'Verifying accuracy', 'Speeding networks', 'A'],
  ['What does "integrity" in the CIA triad mean?', 'Data is accurate and unaltered', 'Data is fast', 'Data is public', 'Data is deleted', 'A'],
  ['What does "availability" in the CIA triad mean?', 'Systems are accessible when needed', 'Data is hidden', 'Data is encrypted', 'Data is random', 'A'],
  ['What is a "botnet"?', 'A network of compromised devices', 'A firewall', 'A backup cluster', 'A VPN service', 'A'],
  ['What is "phishing" usually delivered through?', 'Deceptive emails or messages', 'Hardware upgrades', 'Backups', 'Firewalls', 'A'],
  ['What is "MFA fatigue" attack?', 'Spamming push approvals to trick a user', 'A backup failure', 'A patch', 'A firewall rule', 'A'],
  ['What is "sensitive data" an example of?', 'Passwords, SSNs, card numbers', 'Public blog posts', 'Stock images', 'Open-source code', 'A'],
  ['What is a "security policy"?', 'Rules governing how data is protected', 'A virus', 'A backup', 'A password', 'A'],
  ['Why avoid using public Wi-Fi for banking?', 'Traffic can be intercepted', 'It is too fast', 'It uses too much battery', 'It blocks ads', 'A'],
  ['What is "single sign-on" (SSO)?', 'One login for multiple services', 'Many passwords per app', 'A firewall', 'A backup', 'A'],
  ['What is a "digital certificate" used for?', 'Verifying identity/encryption keys', 'Editing photos', 'Backing up data', 'Compiling code', 'A'],
  ['What is "data backup" important for?', 'Recovering from loss or ransomware', 'Faster CPU', 'More colors', 'Bigger screens', 'A'],
  ['What is "insider threat"?', 'Risk from people within an organization', 'A firewall', 'A patch', 'A VPN', 'A'],
  ['What is "patch management"?', 'Keeping software updated against flaws', 'Deleting all files', 'Disabling backups', 'Sharing passwords', 'A'],
  ['What does "encryption at rest" protect?', 'Stored data', 'Only data in transit', 'CPU speed', 'Screen brightness', 'A'],
  ['What is a "security incident"?', 'An event that may compromise security', 'A scheduled backup', 'A software install', 'A login success', 'A'],
  ['What is the best response to a suspected breach?', 'Report it to the security team immediately', 'Ignore it', 'Hide it', 'Delete logs', 'A'],
].map((row, i) =>
  q('cyber-security', i, row[0] as string, row[1] as string, row[2] as string, row[3] as string, row[4] as string, row[5] as ExamOption),
)

export const examQuestions: ExamQuestion[] = [
  ...digitalMarketing,
  ...dataScienceAi,
  ...webDevelopment,
  ...cyberSecurity,
]

export function getQuestionsByCategory(category: ExamCategory): ExamQuestion[] {
  return examQuestions.filter((question) => question.category === category)
}
