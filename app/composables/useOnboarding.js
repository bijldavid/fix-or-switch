// Keep answers across steps, including the local photo preview, until the demo reloads.
export function useOnboarding() {
    return useState('onboarding', () => ({
        username: '',
        photo: '',
        customPhoto: '',
        preference: '',
        repair: '',
        location: '',
    }))
}
