export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export interface Database {
    public: {
        Tables: {
            projects: {
                Row: {
                    id: number
                    created_at: string
                    title: string
                    description: string
                    tags: string[]
                    color: string
                    link: string | null
                }
                Insert: {
                    id?: number
                    created_at?: string
                    title: string
                    description: string
                    tags?: string[]
                    color?: string
                    link?: string | null
                }
                Update: {
                    id?: number
                    created_at?: string
                    title?: string
                    description?: string
                    tags?: string[]
                    color?: string
                    link?: string | null
                }
            }
            research: {
                Row: {
                    id: number
                    created_at: string
                    title: string
                    journal: string
                    date: string
                    link: string | null
                }
                Insert: {
                    id?: number
                    created_at?: string
                    title: string
                    journal: string
                    date: string
                    link?: string | null
                }
                Update: {
                    id?: number
                    created_at?: string
                    title?: string
                    journal?: string
                    date?: string
                    link?: string | null
                }
            }
            skills: {
                Row: {
                    id: number
                    created_at: string
                    name: string
                    category: string | null
                }
                Insert: {
                    id?: number
                    created_at?: string
                    name: string
                    category?: string | null
                }
                Update: {
                    id?: number
                    created_at?: string
                    name?: string
                    category?: string | null
                }
            }
            messages: {
                Row: {
                    id: number
                    created_at: string
                    name: string
                    email: string
                    message: string
                }
                Insert: {
                    id?: number
                    created_at?: string
                    name: string
                    email: string
                    message: string
                }
                Update: {
                    id?: number
                    created_at?: string
                    name?: string
                    email?: string
                    message?: string
                }
            }
            site_settings: {
                Row: {
                    id: number
                    hero_name: string
                    hero_taglines: string[]
                    contact_email: string
                    contact_phone: string
                    contact_location: string
                }
                Insert: {
                    id?: number
                    hero_name?: string
                    hero_taglines?: string[]
                    contact_email?: string
                    contact_phone?: string
                    contact_location?: string
                }
                Update: {
                    id?: number
                    hero_name?: string
                    hero_taglines?: string[]
                    contact_email?: string
                    contact_phone?: string
                    contact_location?: string
                }
            }
        }
    }
}
