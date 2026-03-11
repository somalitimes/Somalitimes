-- Add Row Level Security policies to the articles table for staff and admin roles

-- Allow staff and admin to INSERT articles
DROP POLICY IF EXISTS "Staff and admins can insert articles" ON public.articles;
CREATE POLICY "Staff and admins can insert articles"
    ON public.articles
    FOR INSERT
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.profiles 
            WHERE id = auth.uid() AND role IN ('staff', 'admin')
        )
    );

-- Allow staff and admin to UPDATE articles
DROP POLICY IF EXISTS "Staff and admins can update articles" ON public.articles;
CREATE POLICY "Staff and admins can update articles"
    ON public.articles
    FOR UPDATE
    USING (
        EXISTS (
            SELECT 1 FROM public.profiles 
            WHERE id = auth.uid() AND role IN ('staff', 'admin')
        )
    );

-- Allow staff and admin to DELETE articles
DROP POLICY IF EXISTS "Staff and admins can delete articles" ON public.articles;
CREATE POLICY "Staff and admins can delete articles"
    ON public.articles
    FOR DELETE
    USING (
        EXISTS (
            SELECT 1 FROM public.profiles 
            WHERE id = auth.uid() AND role IN ('staff', 'admin')
        )
    );
