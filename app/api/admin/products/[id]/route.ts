import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const supabase = await createClient();

    const { data: product, error } = await supabase
      .from('products')
      .select('*, category:categories(*)')
      .eq('id', params.id)
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 404 });
    }

    return NextResponse.json({ product });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const supabase = await createClient();

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single();

    if (profile?.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const body = await request.json();

    let originalSlug = body.slug;
    let counter = 0;
    let success = false;
    let product = null;
    let lastError = null;

    while (!success && counter < 10) {
      const payload = {
        ...body,
      };
      if (originalSlug) {
        payload.slug = counter === 0 ? originalSlug : `${originalSlug}-${counter}`;
      }

      const { data, error } = await supabase
        .from('products')
        .update(payload)
        .eq('id', params.id)
        .select()
        .single();

      if (error) {
        lastError = error;
        if (error.code === '23505' && error.message.includes('products_slug_key')) {
          counter++;
        } else {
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
      return NextResponse.json({ error: lastError?.message || 'Failed to update product' }, { status: 400 });
    }

    return NextResponse.json({ product });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const supabase = await createClient();

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single();

    if (profile?.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', params.id);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ message: 'Product deleted successfully' });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}
