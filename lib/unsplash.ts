// A simple utility to fetch an image URL from Unsplash.
// In a real-world app, you'd want to use the official Unsplash API client
// and handle errors more gracefully.

// Note: This uses the source.unsplash.com endpoint, which is great for
// placeholders but is not the full API.

const UNSPLASH_URL = 'https://source.unsplash.com/random/800x600/?';

export async function getUnsplashImage(query: string): Promise<string> {
    const url = `${UNSPLASH_URL}${encodeURIComponent(query)}`;
    try {
        // We fetch the URL and check the redirected URL to get the actual image link
        const response = await fetch(url);
        if (response.ok && response.url) {
            return response.url;
        }
        // Fallback if the redirect trick doesn't work
        return url;
    } catch (error) {
        console.error('Failed to fetch Unsplash image, returning placeholder URL.', error);
        // Return the basic URL as a fallback
        return url;
    }
}
