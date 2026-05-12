import { Pool } from 'pg';

const pool = new Pool({
    host: process.env.SUPABASE_HOST,
    port: process.env.SUPABASE_PORT,
    user: process.env.SUPABASE_USER,
    password: process.env.SUPABASE_PASSWORD,
    database: process.env.SUPABASE_DATABASE,
    max: 4,
    ssl: {
        rejectUnauthorized: false
    }
});

export async function GET() {
    try {
        const client = await pool.connect();
        const result = await client.query('SELECT * FROM investors ORDER BY investor_id DESC');
        client.release();
        
        return Response.json({
            success: true,
            data: result.rows,
            count: result.rows.length
        });
    } catch (error) {
        console.error('Database error:', error);
        return Response.json({
            success: false,
            error: error.message
        }, { status: 500 });
    }
}
