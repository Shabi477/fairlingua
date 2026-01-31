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
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          avatar_url: string | null
          role: 'student' | 'tutor' | 'admin'
          timezone: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          avatar_url?: string | null
          role?: 'student' | 'tutor' | 'admin'
          timezone?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          avatar_url?: string | null
          role?: 'student' | 'tutor' | 'admin'
          timezone?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      tutor_profiles: {
        Row: {
          id: string
          user_id: string
          headline: string | null
          bio: string | null
          video_url: string | null
          hourly_rate: number
          trial_rate: number | null
          languages_taught: string[]
          languages_spoken: string[]
          country: string | null
          is_verified: boolean
          is_active: boolean
          total_lessons: number
          total_hours: number
          rating: number
          review_count: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          headline?: string | null
          bio?: string | null
          video_url?: string | null
          hourly_rate?: number
          trial_rate?: number | null
          languages_taught?: string[]
          languages_spoken?: string[]
          country?: string | null
          is_verified?: boolean
          is_active?: boolean
          total_lessons?: number
          total_hours?: number
          rating?: number
          review_count?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          headline?: string | null
          bio?: string | null
          video_url?: string | null
          hourly_rate?: number
          trial_rate?: number | null
          languages_taught?: string[]
          languages_spoken?: string[]
          country?: string | null
          is_verified?: boolean
          is_active?: boolean
          total_lessons?: number
          total_hours?: number
          rating?: number
          review_count?: number
          created_at?: string
          updated_at?: string
        }
      }
      lessons: {
        Row: {
          id: string
          tutor_id: string | null
          student_id: string | null
          scheduled_at: string
          duration_minutes: number
          status: 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'no_show'
          lesson_type: 'trial' | 'regular'
          price: number
          tutor_earnings: number
          platform_fee: number
          language: string
          notes: string | null
          meeting_url: string | null
          cancelled_by: string | null
          cancelled_at: string | null
          cancellation_reason: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          tutor_id?: string | null
          student_id?: string | null
          scheduled_at: string
          duration_minutes?: number
          status?: 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'no_show'
          lesson_type?: 'trial' | 'regular'
          price: number
          tutor_earnings: number
          platform_fee: number
          language: string
          notes?: string | null
          meeting_url?: string | null
          cancelled_by?: string | null
          cancelled_at?: string | null
          cancellation_reason?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          tutor_id?: string | null
          student_id?: string | null
          scheduled_at?: string
          duration_minutes?: number
          status?: 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'no_show'
          lesson_type?: 'trial' | 'regular'
          price?: number
          tutor_earnings?: number
          platform_fee?: number
          language?: string
          notes?: string | null
          meeting_url?: string | null
          cancelled_by?: string | null
          cancelled_at?: string | null
          cancellation_reason?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      reviews: {
        Row: {
          id: string
          lesson_id: string
          tutor_id: string
          student_id: string
          rating: number
          comment: string | null
          created_at: string
        }
        Insert: {
          id?: string
          lesson_id: string
          tutor_id: string
          student_id: string
          rating: number
          comment?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          lesson_id?: string
          tutor_id?: string
          student_id?: string
          rating?: number
          comment?: string | null
          created_at?: string
        }
      }
      conversations: {
        Row: {
          id: string
          participant_1: string
          participant_2: string
          last_message_at: string
          created_at: string
        }
        Insert: {
          id?: string
          participant_1: string
          participant_2: string
          last_message_at?: string
          created_at?: string
        }
        Update: {
          id?: string
          participant_1?: string
          participant_2?: string
          last_message_at?: string
          created_at?: string
        }
      }
      messages: {
        Row: {
          id: string
          conversation_id: string
          sender_id: string
          content: string
          is_read: boolean
          created_at: string
        }
        Insert: {
          id?: string
          conversation_id: string
          sender_id: string
          content: string
          is_read?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          conversation_id?: string
          sender_id?: string
          content?: string
          is_read?: boolean
          created_at?: string
        }
      }
      saved_tutors: {
        Row: {
          id: string
          student_id: string
          tutor_id: string
          created_at: string
        }
        Insert: {
          id?: string
          student_id: string
          tutor_id: string
          created_at?: string
        }
        Update: {
          id?: string
          student_id?: string
          tutor_id?: string
          created_at?: string
        }
      }
      tutor_availability: {
        Row: {
          id: string
          tutor_id: string
          day_of_week: number
          start_time: string
          end_time: string
          is_available: boolean
          created_at: string
        }
        Insert: {
          id?: string
          tutor_id: string
          day_of_week: number
          start_time: string
          end_time: string
          is_available?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          tutor_id?: string
          day_of_week?: number
          start_time?: string
          end_time?: string
          is_available?: boolean
          created_at?: string
        }
      }
      payouts: {
        Row: {
          id: string
          tutor_id: string
          amount: number
          status: 'pending' | 'processing' | 'completed' | 'failed'
          payout_method: string | null
          payout_details: Json | null
          period_start: string
          period_end: string
          processed_at: string | null
          created_at: string
        }
        Insert: {
          id?: string
          tutor_id: string
          amount: number
          status?: 'pending' | 'processing' | 'completed' | 'failed'
          payout_method?: string | null
          payout_details?: Json | null
          period_start: string
          period_end: string
          processed_at?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          tutor_id?: string
          amount?: number
          status?: 'pending' | 'processing' | 'completed' | 'failed'
          payout_method?: string | null
          payout_details?: Json | null
          period_start?: string
          period_end?: string
          processed_at?: string | null
          created_at?: string
        }
      }
    }
  }
}
