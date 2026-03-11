-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create Articles Table
CREATE TABLE IF NOT EXISTS public.articles (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    title TEXT NOT NULL,
    excerpt TEXT,
    content TEXT,
    category TEXT NOT NULL CHECK (category IN ('Politics', 'Business', 'Tech', 'Sports', 'Culture & Lifestyle', 'Local', 'International')),
    image_url TEXT,
    published_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    author TEXT DEFAULT 'somaliTimes Staff',
    is_featured BOOLEAN DEFAULT FALSE,
    is_breaking BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create Subscribers Table (for newsletter)
CREATE TABLE IF NOT EXISTS public.subscribers (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    subscribed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert Initial Mock Data
INSERT INTO public.articles (title, excerpt, content, category, image_url, author, is_featured, is_breaking)
VALUES
    ('Somalia''s Economic Outlook Strengthens Amid New Trade Agreements', 'The Federal Government of Somalia has signed a series of landmark trade deals aimed at boosting regional integration and attracting foreign investment.', 'Full content goes here...', 'Business', 'https://picsum.photos/seed/somalia-business/1200/800', 'Ahmed Hassan', TRUE, FALSE),
    ('New Tech Hub Opens in Mogadishu to Support Local Startups', 'A state-of-the-art technology center has been inaugurated in the capital, providing resources and mentorship for the next generation of Somali entrepreneurs.', 'Full content goes here...', 'Tech', 'https://picsum.photos/seed/tech-hub/600/400', 'Fartun Ali', FALSE, FALSE),
    ('National Football Team Prepares for Upcoming African Cup Qualifiers', 'The Ocean Stars are intensifying their training sessions as they gear up for the crucial qualifying matches next month.', 'Full content goes here...', 'Sports', 'https://picsum.photos/seed/football/600/400', 'Mohamed Abdi', FALSE, FALSE),
    ('Parliament Debates New Environmental Protection Bill', 'Lawmakers are discussing a comprehensive legislative framework to address climate change and preserve Somalia''s natural resources.', 'Full content goes here...', 'Politics', 'https://picsum.photos/seed/politics/600/400', 'Sahra Warsame', FALSE, FALSE),
    ('Somalia joins the East African Community Common Market.', 'Breaking news regarding the EAC joining.', 'Full content...', 'Business', null, 'Staff', FALSE, TRUE),
    ('New digital identity system launched nationwide.', 'Digital IDs roll out across the nation.', 'Full content...', 'Tech', null, 'Staff', FALSE, TRUE);

-- Set up Row Level Security (RLS)
ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscribers ENABLE ROW LEVEL SECURITY;

-- Allow public read access to articles
CREATE POLICY "Allow public read-only access to articles"
    ON public.articles
    FOR SELECT
    TO public
    USING (true);

-- Allow anyone to subscribe (insert only)
CREATE POLICY "Allow public inserts to subscribers"
    ON public.subscribers
    FOR INSERT
    TO public
    WITH CHECK (true);
