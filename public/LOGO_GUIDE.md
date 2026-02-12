# Logo Guide for Reshmiz Collection

## Logo Placement

Place your logo files in the `public/` directory. The recommended files are:

```
public/
├── logo.png          # Main logo (recommended: 200x200px)
├── logo-icon.png     # Square icon (recommended: 100x100px)
└── logo-white.png    # White version for dark backgrounds
```

## Using Your Logo

### Option 1: Replace the placeholder in Sidebar
In `components/layout/Sidebar.tsx`, replace this section:

```tsx
{/* Logo Space - Replace with your logo */}
<div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
  <span className="text-primary-600 font-bold text-xl">R</span>
</div>
```

With your logo image:

```tsx
<Image 
  src="/logo-icon.png" 
  alt="Reshmiz Collection" 
  width={40} 
  height={40}
  className="rounded-lg"
/>
```

### Option 2: Replace the placeholder in Navbar
In `components/layout/Navbar.tsx`, replace this section:

```tsx
{/* Logo Space - Replace with your logo */}
<div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
  <span className="text-white font-bold text-xl">R</span>
</div>
```

With your logo image:

```tsx
<Image 
  src="/logo-icon.png" 
  alt="Reshmiz Collection" 
  width={40} 
  height={40}
  className="rounded-lg"
/>
```

## Don't forget to import Image

Add this import at the top of the component file:

```tsx
import Image from 'next/image';
```

## Recommended Logo Specifications

- **Format**: PNG (with transparency) or SVG
- **Icon Size**: 100x100px to 200x200px (square)
- **Full Logo**: 400x100px (horizontal)
- **Background**: Transparent or white
- **Colors**: Match your brand colors (primary: #0066FF or your custom color)

## Favicon

To add a favicon, place these files in the `app/` directory:
- `app/favicon.ico` (32x32px)
- `app/icon.png` (512x512px)
- `app/apple-icon.png` (180x180px)

Next.js will automatically use them.
