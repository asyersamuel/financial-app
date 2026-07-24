CREATE OR REPLACE function match_transactions (
    query_embedding vector(768),
    match_threshold float,
    match_count int
) 
returns table (
    id uuid,
    type text,
    category text,
    amount numeric,
    description text,
    date date,
    user_id uuid,
    similarity float
)

language sql STABLE
AS
$$
    SELECT 
        transactions.id,
        transactions.type,
        transactions.category,
        transactions.amount,
        transactions.description,
        transactions.date,
        transactions.user_id,
        1 - (transactions.embedding <=> query_embedding) as similarity
    FROM transactions
    WHERE 1 - (transactions.embedding <=> query_embedding) > match_threshold
    ORDER BY transactions.embedding <=> query_embedding
    LIMIT match_count;
$$;