import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Database = {
  public: {
    Tables: {
      contact_form_submissions: {
        Row: {
          id: string
          created_at: string
          full_name: string
          email_address: string
          phone_number: string
          property_address: string | null
          service_required: string
          message: string
          status: string
        }
        Insert: {
          id?: string
          created_at?: string
          full_name: string
          email_address: string
          phone_number: string
          property_address?: string | null
          service_required: string
          message: string
          status?: string
        }
        Update: {
          id?: string
          created_at?: string
          full_name?: string
          email_address?: string
          phone_number?: string
          property_address?: string | null
          service_required?: string
          message?: string
          status?: string
        }
      }
      contact_info: {
        Row: {
          id: string
          created_at: string
          updated_at: string
          phone: string
          email: string
          address: string
          working_hours: Record<string, string>
          emergency_services_available: boolean
        }
        Insert: {
          id?: string
          created_at?: string
          updated_at?: string
          phone: string
          email: string
          address: string
          working_hours?: Record<string, string>
          emergency_services_available?: boolean
        }
        Update: {
          id?: string
          created_at?: string
          updated_at?: string
          phone?: string
          email?: string
          address?: string
          working_hours?: Record<string, string>
          emergency_services_available?: boolean
        }
      }
      past_work_collections: {
        Row: {
          id: string
          created_at: string
          updated_at: string
          name: string
          description: string | null
          display_order: number
          is_visible: boolean
        }
        Insert: {
          id?: string
          created_at?: string
          updated_at?: string
          name: string
          description?: string | null
          display_order?: number
          is_visible?: boolean
        }
        Update: {
          id?: string
          created_at?: string
          updated_at?: string
          name?: string
          description?: string | null
          display_order?: number
          is_visible?: boolean
        }
      }
      media_items: {
        Row: {
          id: string
          created_at: string
          collection_id: string
          file_url: string
          file_type: string
          caption: string | null
          display_order: number
          is_visible: boolean
        }
        Insert: {
          id?: string
          created_at?: string
          collection_id: string
          file_url: string
          file_type: string
          caption?: string | null
          display_order?: number
          is_visible?: boolean
        }
        Update: {
          id?: string
          created_at?: string
          collection_id?: string
          file_url?: string
          file_type?: string
          caption?: string | null
          display_order?: number
          is_visible?: boolean
        }
      }
      service_pages: {
        Row: {
          id: string
          created_at: string
          updated_at: string
          service_id: string
          title: string
          description: string | null
          pricing_info: string | null
          faqs: any
        }
        Insert: {
          id?: string
          created_at?: string
          updated_at?: string
          service_id: string
          title: string
          description?: string | null
          pricing_info?: string | null
          faqs?: any
        }
        Update: {
          id?: string
          created_at?: string
          updated_at?: string
          service_id?: string
          title?: string
          description?: string | null
          pricing_info?: string | null
          faqs?: any
        }
      }
      global_announcements: {
        Row: {
          id: string
          created_at: string
          updated_at: string
          title: string
          message: string
          banner_type: string
          start_date: string
          end_date: string | null
          is_active: boolean
        }
        Insert: {
          id?: string
          created_at?: string
          updated_at?: string
          title: string
          message: string
          banner_type?: string
          start_date?: string
          end_date?: string | null
          is_active?: boolean
        }
        Update: {
          id?: string
          created_at?: string
          updated_at?: string
          title?: string
          message?: string
          banner_type?: string
          start_date?: string
          end_date?: string | null
          is_active?: boolean
        }
      }
      admin_settings: {
        Row: {
          id: string
          created_at: string
          updated_at: string
          setting_key: string
          setting_value: any
        }
        Insert: {
          id?: string
          created_at?: string
          updated_at?: string
          setting_key: string
          setting_value: any
        }
        Update: {
          id?: string
          created_at?: string
          updated_at?: string
          setting_key?: string
          setting_value?: any
        }
      }
    }
    testimonials: {
      Row: {
        id: string
        created_at: string
        name: string
        location: string
        service: string
        rating: number
        text: string
        approved: boolean
      }
      Insert: {
        id?: string
        created_at?: string
        name: string
        location: string
        service: string
        rating: number
        text: string
        approved?: boolean
      }
      Update: {
        id?: string
        created_at?: string
        name?: string
        location?: string
        service?: string
        rating?: number
        text?: string
        approved?: boolean
      }
    }
  }
}