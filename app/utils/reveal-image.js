// decode() also covers cached images that finished loading before hydration.
export async function revealImage(image) {
    if (!image) return

    try {
        await image.decode()
    } catch {
        // Keep the native fallback for meaningful alt text, hide broken decoration.
        if (!image.naturalWidth && !image.alt) return
    }

    image.dataset.ready = ''
}
