/*
  # Insert Sample Data for Financial Express Portal

  1. Sample Data
    - Blogs with financial content
    - Videos with financial topics
    - Financial tools and calculators
    - Government schemes and policies

  2. Categories
    - Business, Markets, Technology, Money, Auto, General
*/

-- Insert sample blogs
INSERT INTO blogs (title, slug, description, content, image_url, category, author) VALUES
(
  'Understanding Stock Market Trends in 2025',
  'understanding-stock-market-trends-2025',
  'A comprehensive analysis of current stock market trends and what investors should expect in 2025.',
  'The stock market has shown remarkable resilience in recent months, with several key indicators pointing towards sustained growth. This analysis covers the major trends shaping the market landscape...',
  'https://images.pexels.com/photos/730547/pexels-photo-730547.jpeg?auto=compress&cs=tinysrgb&w=800',
  'markets',
  'Rajesh Kumar'
),
(
  'RBI Monetary Policy: Impact on Banking Sector',
  'rbi-monetary-policy-banking-impact',
  'Examining how the latest RBI monetary policy decisions are affecting the banking sector and lending rates.',
  'The Reserve Bank of India''s recent policy announcements have significant implications for the banking sector. This detailed analysis explores the impact on interest rates, lending patterns...',
  'https://images.pexels.com/photos/4386321/pexels-photo-4386321.jpeg?auto=compress&cs=tinysrgb&w=800',
  'business',
  'Priya Sharma'
),
(
  'Electric Vehicle Revolution in India',
  'electric-vehicle-revolution-india',
  'How the EV revolution is transforming India''s automotive landscape and creating new investment opportunities.',
  'India''s electric vehicle market is experiencing unprecedented growth, driven by government policies, technological advances, and changing consumer preferences...',
  'https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=800',
  'auto',
  'Amit Patel'
),
(
  'Cryptocurrency Regulations: What Investors Need to Know',
  'cryptocurrency-regulations-investors-guide',
  'A comprehensive guide to understanding the current regulatory landscape for cryptocurrencies in India.',
  'The cryptocurrency market continues to evolve rapidly, with regulatory clarity becoming increasingly important for investors and traders...',
  'https://images.pexels.com/photos/7567443/pexels-photo-7567443.jpeg?auto=compress&cs=tinysrgb&w=800',
  'technology',
  'Sunita Gupta'
),
(
  'Personal Finance: Building Wealth in Your 30s',
  'personal-finance-building-wealth-30s',
  'Essential strategies for building long-term wealth and achieving financial independence in your thirties.',
  'Your thirties are a crucial decade for wealth building. This comprehensive guide covers investment strategies, retirement planning, and financial discipline...',
  'https://images.pexels.com/photos/259027/pexels-photo-259027.jpeg?auto=compress&cs=tinysrgb&w=800',
  'money',
  'Vikram Singh'
),
(
  'Infrastructure Development: Government''s New Vision',
  'infrastructure-development-government-vision',
  'Analyzing the government''s ambitious infrastructure development plans and their economic implications.',
  'The government''s new infrastructure development blueprint promises to transform India''s economic landscape through strategic investments in transportation, digital connectivity...',
  'https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=800',
  'business',
  'Neha Joshi'
);

-- Insert sample videos
INSERT INTO videos (title, youtube_link, thumbnail, category) VALUES
(
  'Market Analysis: Weekly Wrap-up',
  'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  'https://images.pexels.com/photos/1587927/pexels-photo-1587927.jpeg?auto=compress&cs=tinysrgb&w=800',
  'markets'
),
(
  'Understanding Mutual Funds',
  'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  'https://images.pexels.com/photos/3943716/pexels-photo-3943716.jpeg?auto=compress&cs=tinysrgb&w=800',
  'money'
),
(
  'Tech Stocks: Future Prospects',
  'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  'https://images.pexels.com/photos/442150/pexels-photo-442150.jpeg?auto=compress&cs=tinysrgb&w=800',
  'technology'
),
(
  'Auto Industry Trends 2025',
  'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  'https://images.pexels.com/photos/1319854/pexels-photo-1319854.jpeg?auto=compress&cs=tinysrgb&w=800',
  'auto'
),
(
  'Banking Sector Analysis',
  'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  'https://images.pexels.com/photos/259200/pexels-photo-259200.jpeg?auto=compress&cs=tinysrgb&w=800',
  'business'
),
(
  'Investment Strategies for Beginners',
  'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  'https://images.pexels.com/photos/3483098/pexels-photo-3483098.jpeg?auto=compress&cs=tinysrgb&w=800',
  'money'
);

-- Insert sample tools
INSERT INTO tools (title, url, description, category, icon) VALUES
(
  'SIP Calculator',
  'https://example.com/sip-calculator',
  'Calculate your systematic investment plan returns with our advanced SIP calculator. Plan your investments better.',
  'money',
  'calculator'
),
(
  'EMI Calculator',
  'https://example.com/emi-calculator',
  'Calculate your equated monthly installments for loans with our easy-to-use EMI calculator.',
  'money',
  'calculator'
),
(
  'Tax Calculator 2025',
  'https://example.com/tax-calculator',
  'Calculate your income tax liability for FY 2024-25 with our comprehensive tax calculator.',
  'money',
  'calculator'
),
(
  'Stock Screener',
  'https://example.com/stock-screener',
  'Advanced stock screening tool to filter stocks based on fundamental and technical parameters.',
  'markets',
  'search'
),
(
  'Portfolio Tracker',
  'https://example.com/portfolio-tracker',
  'Track your investment portfolio performance across stocks, mutual funds, and other assets.',
  'markets',
  'trending-up'
),
(
  'Currency Converter',
  'https://example.com/currency-converter',
  'Real-time currency conversion tool with live exchange rates for all major currencies.',
  'business',
  'dollar-sign'
);

-- Insert sample schemes
INSERT INTO schemes (title, description, target_audience, document_link, category) VALUES
(
  'Pradhan Mantri Mudra Yojana',
  'Provides loans up to ₹10 lakh for small businesses and entrepreneurs to promote self-employment.',
  'Small business owners, entrepreneurs, micro-enterprises',
  'https://example.com/mudra-scheme.pdf',
  'business'
),
(
  'Startup India Initiative',
  'Government program to promote startups with funding, tax benefits, and regulatory support.',
  'Startups, entrepreneurs, innovators',
  'https://example.com/startup-india.pdf',
  'business'
),
(
  'Atal Pension Yojana',
  'Pension scheme for unorganized sector workers providing guaranteed pension after age 60.',
  'Unorganized sector workers, individuals aged 18-40',
  'https://example.com/atal-pension.pdf',
  'money'
),
(
  'PM Kisan Samman Nidhi',
  'Direct income support scheme providing ₹6,000 per year to eligible farmer families.',
  'Small and marginal farmers',
  'https://example.com/pm-kisan.pdf',
  'business'
),
(
  'Digital India Land Records',
  'Digitization of land records for transparent and efficient land administration.',
  'Land owners, farmers, government officials',
  'https://example.com/digital-land-records.pdf',
  'technology'
),
(
  'Production Linked Incentive (PLI)',
  'Incentive scheme to boost domestic manufacturing across key sectors.',
  'Manufacturing companies, investors',
  'https://example.com/pli-scheme.pdf',
  'business'
);