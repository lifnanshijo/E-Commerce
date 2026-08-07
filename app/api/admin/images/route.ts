import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { NextResponse } from 'next/server';

const BUCKET = 'product-images';
const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_EXTENSIONS = ['png', 'jpg', 'jpeg', 'webp', 'gif', 'avif', 'svg'];

function extensionFor(file: File): string {
  const match = file.name.toLowerCase().match(/\.([a-z0-9]+)$/);
  if (match && ALLOWED_EXTENSIONS.includes(match[1])) {
    return match[1] === 'jpeg' ? 'jpg' : match[1];
  }
  return 'png';
}

async function ensureBucket(admin: ReturnType<typeof createAdminClient>) {
  const { data, error } = await admin.storage.getBucket(BUCKET);
  if (error || !data) {
    await admin.storage.createBucket(BUCKET, {
      public: true,
      fileSizeLimit: MAX_IMAGE_SIZE,
    });
  } else if (data.public !== true) {
    await admin.storage.updateBucket(BUCKET, { public: true });
  }
}

export async function POST(request: Request) {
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

    const formData = await request.formData();
    const files = formData.getAll('images').filter((f) => f instanceof File) as File[];

    if (files.length === 0) {
      return NextResponse.json({ error: 'No images provided' }, { status: 400 });
    }

    const admin = createAdminClient();
    await ensureBucket(admin);

    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');

    const urls: string[] = [];

    for (const file of files) {
      if (!file.type.startsWith('image/')) {
        return NextResponse.json(
          { error: `"${file.name}" is not an image file` },
          { status: 400 }
        );
      }
      if (file.size > MAX_IMAGE_SIZE) {
        return NextResponse.json(
          { error: `"${file.name}" exceeds the 5MB size limit` },
          { status: 400 }
        );
      }

      // Unique filename using UUID + timestamp, organized by year/month.
      const path = `${year}/${month}/${crypto.randomUUID()}-${Date.now()}.${extensionFor(file)}`;

      const bytes = new Uint8Array(await file.arrayBuffer());
      const { error: uploadError } = await admin.storage
        .from(BUCKET)
        .upload(path, bytes, { contentType: file.type, upsert: false });

      if (uploadError) {
        return NextResponse.json({ error: uploadError.message }, { status: 400 });
      }

      const { data: publicData } = admin.storage.from(BUCKET).getPublicUrl(path);
      urls.push(publicData.publicUrl);
    }

    return NextResponse.json({ urls }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}