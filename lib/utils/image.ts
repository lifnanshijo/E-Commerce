export function getSafeImageUrl(url?: string): string {
    const placeholder = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80';
    if (!url) return placeholder;

    // Clean string in case of leading/trailing whitespaces
    const cleanUrl = url.trim();

    // If it starts with sandbox:/, file:/, or is not a proper public/relative URL pathway
    if (
        cleanUrl.startsWith('sandbox:') ||
        cleanUrl.startsWith('file:') ||
        (!cleanUrl.startsWith('http://') && !cleanUrl.startsWith('https://') && !cleanUrl.startsWith('/'))
    ) {
        return placeholder;
    }
    return cleanUrl;
}
