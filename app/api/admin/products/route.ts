import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const supabase = await createClient();

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Check if the user is an admin using the is_admin RPC function
    const { data: { is_admin } } = await supabase.rpc('is_admin', { user_id: user.id });
    if (!is_admin) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const body = await request.json();

    let originalSlug = body.slug || '';
    let counter = 0;
    let success = false;
    let product = null;
    let lastError = null;

    while (!success && counter < 10) {
      const payload = {
        ...body,
        slug: counter === 0 ? originalSlug : `${originalSlug}-${counter}`
      };

      const { data, error } = await supabase
        .from('products')
        .insert([payload])
        .select()
        .single();

      if (error) {
        lastError = error;
        // Verify if it is a unique key violation on products_slug_key
        if (error.code === '23505' && error.message.includes('products_slug_key')) {
          counter++;
        } else {
          // If it is another error (like validation, missing fields), don't retry and return it
          break;
        }
      } else {
        product = data;
        success = true;
      }
    }

    if (!success) {
      if (lastError && lastError.code === '23505' && lastError.message.includes('products_slug_key')) {
        return NextResponse.json(
          { error: 'A product with this slug already exists. Please choose a different slug.' },
          { status: 400 }
        );
      }
      return NextResponse.json({ error: lastError?.message || 'Failed to save product' }, { status: 400 });
    }

    return NextResponse.json({ product }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  try {
    const supabase = await createClient();

    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const category = searchParams.get('category');

    let query = supabase
      .from('products')
      .select('*, category:categories(*)');

    if (status) {
      query = query.eq('status', status);
    }

    if (category) {
      query = query.eq('category_id', category);
    }

    const { data: products, error } = await query.order('created_at', { ascending: false });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ products });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}
