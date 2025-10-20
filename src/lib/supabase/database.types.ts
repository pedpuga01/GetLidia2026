export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      payments: {
        Row: {
          id: string
          student_id: string
          course_id: string
          amount: number
          status: 'pending' | 'paid' | 'overdue' | 'cancelled'
          due_date: string
          paid_date: string | null
          payment_method: 'cash' | 'transfer' | 'webpay' | 'mercadopago' | null
          notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          student_id: string
          course_id: string
          amount: number
          status?: 'pending' | 'paid' | 'overdue' | 'cancelled'
          due_date: string
          paid_date?: string | null
          payment_method?: 'cash' | 'transfer' | 'webpay' | 'mercadopago' | null
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          student_id?: string
          course_id?: string
          amount?: number
          status?: 'pending' | 'paid' | 'overdue' | 'cancelled'
          due_date?: string
          paid_date?: string | null
          payment_method?: 'cash' | 'transfer' | 'webpay' | 'mercadopago' | null
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      payment_reminders: {
        Row: {
          id: string
          payment_id: string
          sent_date: string
          method: 'email' | 'whatsapp'
          status: 'sent' | 'failed'
          created_at: string
        }
        Insert: {
          id?: string
          payment_id: string
          sent_date?: string
          method: 'email' | 'whatsapp'
          status?: 'sent' | 'failed'
          created_at?: string
        }
        Update: {
          id?: string
          payment_id?: string
          sent_date?: string
          method?: 'email' | 'whatsapp'
          status?: 'sent' | 'failed'
          created_at?: string
        }
      }
    }
  }
}