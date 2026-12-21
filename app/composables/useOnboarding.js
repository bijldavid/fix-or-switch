// Keep answers across steps, including the local photo preview, until the demo reloads.
export function useOnboarding() {
    return useState('onboarding', () => ({
        username: '',
        photo: '',
        customPhoto: '',
        preferences: [],
        repair: '',
        location: '',
        manualLocation: '',
    }))
}

export function hasOnboardingLocation({ location, manualLocation }) {
    return Boolean(location) || manualLocation.replace(/\s/g, '').length >= 3
}
