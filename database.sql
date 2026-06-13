-- Create the orders table
CREATE TABLE IF NOT EXISTS public.orders (
    id TEXT PRIMARY KEY,
    items JSONB NOT NULL,
    total NUMERIC NOT NULL,
    "paymentMethod" TEXT NOT NULL,
    "tableNumber" TEXT,
    status TEXT NOT NULL DEFAULT 'placed',
    "createdAt" TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    "estimatedReadyTime" TIMESTAMP WITH TIME ZONE,
    "userId" TEXT NOT NULL,
    "userName" TEXT NOT NULL
);

-- Enable Row Level Security (RLS) on the table
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

-- Create policies to allow the frontend to access and modify orders
-- (Note: Since we are using an anonymous/public client without auth, we allow all operations)
CREATE POLICY "Allow anonymous read access" ON public.orders FOR SELECT USING (true);
CREATE POLICY "Allow anonymous insert access" ON public.orders FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow anonymous update access" ON public.orders FOR UPDATE USING (true);
CREATE POLICY "Allow anonymous delete access" ON public.orders FOR DELETE USING (true);

-- Enable realtime broadcasts for the orders table (run this if you haven't enabled realtime in the Supabase dashboard)
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables 
    WHERE pubname = 'supabase_realtime' AND tablename = 'orders'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.orders;
  END IF;
END
$$;
