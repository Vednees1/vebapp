import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import * as api from '../shared/api/client'

const useStore = create(
    persist(
        (set, get) => ({
            // User
            user: null,
            setUser: (user) => set({ user }),

            // Profile
            profile: null,
            isLoadingProfile: false,
            profileError: null,

            fetchProfile: async () => {
                // Check cache
                const cached = get().getCached('profile')
                if (cached) {
                    set({ profile: cached })
                    return cached
                }

                set({ isLoadingProfile: true, profileError: null })
                try {
                    const data = await api.getUserProfile()
                    set({ profile: data, isLoadingProfile: false })
                    get().setCache('profile', data, 5 * 60 * 1000) // 5 min cache
                    return data
                } catch (error) {
                    set({ profileError: error.message, isLoadingProfile: false })
                    throw error
                }
            },

            // VPN Config
            vpnConfig: null,
            isLoadingConfig: false,
            configError: null,

            fetchVPNConfig: async () => {
                const cached = get().getCached('vpnConfig')
                if (cached) {
                    set({ vpnConfig: cached })
                    return cached
                }

                set({ isLoadingConfig: true, configError: null })
                try {
                    const data = await api.getVPNConfig()
                    set({ vpnConfig: data, isLoadingConfig: false })
                    get().setCache('vpnConfig', data, 10 * 60 * 1000) // 10 min cache
                    return data
                } catch (error) {
                    set({ configError: error.message, isLoadingConfig: false })
                    throw error
                }
            },

            // Cache management
            cache: new Map(),

            getCached: (key) => {
                const item = get().cache.get(key)
                if (!item) return null

                if (Date.now() > item.expires) {
                    get().cache.delete(key)
                    return null
                }

                return item.value
            },

            setCache: (key, value, ttl = 5 * 60 * 1000) => {
                const cache = new Map(get().cache)
                cache.set(key, {
                    value,
                    expires: Date.now() + ttl
                })
                set({ cache })
            },

            clearCache: (pattern) => {
                if (pattern) {
                    const cache = new Map(get().cache)
                    for (const key of cache.keys()) {
                        if (key.includes(pattern)) {
                            cache.delete(key)
                        }
                    }
                    set({ cache })
                } else {
                    set({ cache: new Map() })
                }
            },

            // UI State
            theme: 'dark',
            setTheme: (theme) => set({ theme }),
        }),
        {
            name: 'vpn-store',
            partialize: (state) => ({
                user: state.user,
                theme: state.theme,
            }),
        }
    )
)

export default useStore
