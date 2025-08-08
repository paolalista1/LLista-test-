export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instanciate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.4"
  }
  public: {
    Tables: {
      calendar_entries: {
        Row: {
          activity: string | null
          appointment_type: string | null
          content: string
          created_at: string
          date: string
          dress_info: string | null
          id: string
          notes: string | null
          person_name: string | null
          reminded: boolean | null
          time_slot: string | null
          updated_at: string
        }
        Insert: {
          activity?: string | null
          appointment_type?: string | null
          content?: string
          created_at?: string
          date: string
          dress_info?: string | null
          id?: string
          notes?: string | null
          person_name?: string | null
          reminded?: boolean | null
          time_slot?: string | null
          updated_at?: string
        }
        Update: {
          activity?: string | null
          appointment_type?: string | null
          content?: string
          created_at?: string
          date?: string
          dress_info?: string | null
          id?: string
          notes?: string | null
          person_name?: string | null
          reminded?: boolean | null
          time_slot?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      customer_uploads: {
        Row: {
          created_at: string
          id: string
          request_id: string
          upload_type: string
          upload_url: string
        }
        Insert: {
          created_at?: string
          id?: string
          request_id: string
          upload_type: string
          upload_url: string
        }
        Update: {
          created_at?: string
          id?: string
          request_id?: string
          upload_type?: string
          upload_url?: string
        }
        Relationships: [
          {
            foreignKeyName: "customer_uploads_request_id_fkey"
            columns: ["request_id"]
            isOneToOne: false
            referencedRelation: "dress_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      damages: {
        Row: {
          cost: number | null
          created_at: string
          damage_description: string | null
          damage_type: string
          dress_id: string
          id: string
          owner_alerted: boolean
          paid_by_renter: boolean
          picked_up: boolean
          rental_id: string | null
          renter_name: string | null
          returned_to_owner: boolean
          taken_to_service: boolean
          updated_at: string
        }
        Insert: {
          cost?: number | null
          created_at?: string
          damage_description?: string | null
          damage_type: string
          dress_id: string
          id?: string
          owner_alerted?: boolean
          paid_by_renter?: boolean
          picked_up?: boolean
          rental_id?: string | null
          renter_name?: string | null
          returned_to_owner?: boolean
          taken_to_service?: boolean
          updated_at?: string
        }
        Update: {
          cost?: number | null
          created_at?: string
          damage_description?: string | null
          damage_type?: string
          dress_id?: string
          id?: string
          owner_alerted?: boolean
          paid_by_renter?: boolean
          picked_up?: boolean
          rental_id?: string | null
          renter_name?: string | null
          returned_to_owner?: boolean
          taken_to_service?: boolean
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "damages_dress_id_fkey"
            columns: ["dress_id"]
            isOneToOne: false
            referencedRelation: "dresses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "damages_rental_id_fkey"
            columns: ["rental_id"]
            isOneToOne: false
            referencedRelation: "rentals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_damages_dress"
            columns: ["dress_id"]
            isOneToOne: false
            referencedRelation: "dresses"
            referencedColumns: ["id"]
          },
        ]
      }
      dress_request_conflicts: {
        Row: {
          conflict_priority: number
          conflict_type: string
          conflicting_request_id: string
          created_at: string
          id: string
          primary_request_id: string
          resolution_notes: string | null
          resolution_status: string
          resolved_at: string | null
        }
        Insert: {
          conflict_priority?: number
          conflict_type?: string
          conflicting_request_id: string
          created_at?: string
          id?: string
          primary_request_id: string
          resolution_notes?: string | null
          resolution_status?: string
          resolved_at?: string | null
        }
        Update: {
          conflict_priority?: number
          conflict_type?: string
          conflicting_request_id?: string
          created_at?: string
          id?: string
          primary_request_id?: string
          resolution_notes?: string | null
          resolution_status?: string
          resolved_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "dress_request_conflicts_conflicting_request_id_fkey"
            columns: ["conflicting_request_id"]
            isOneToOne: false
            referencedRelation: "dress_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dress_request_conflicts_primary_request_id_fkey"
            columns: ["primary_request_id"]
            isOneToOne: false
            referencedRelation: "dress_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      dress_requests: {
        Row: {
          acknowledgment_confirmed: boolean
          admin_notes: string | null
          availability_preference: string | null
          backup_rental_date: string | null
          contact_info: string
          created_at: string
          customer_name: string
          dress_id: string
          has_conflicts: boolean | null
          id: string
          owner_confirmed_at: string | null
          owner_contact_notes: string | null
          owner_contacted_at: string | null
          preferred_rental_date: string
          priority_level: string
          questions_concerns: string | null
          queue_position: number | null
          request_status: string
          request_type: string
          tracking_id: string | null
          updated_at: string
        }
        Insert: {
          acknowledgment_confirmed?: boolean
          admin_notes?: string | null
          availability_preference?: string | null
          backup_rental_date?: string | null
          contact_info: string
          created_at?: string
          customer_name: string
          dress_id: string
          has_conflicts?: boolean | null
          id?: string
          owner_confirmed_at?: string | null
          owner_contact_notes?: string | null
          owner_contacted_at?: string | null
          preferred_rental_date: string
          priority_level?: string
          questions_concerns?: string | null
          queue_position?: number | null
          request_status?: string
          request_type?: string
          tracking_id?: string | null
          updated_at?: string
        }
        Update: {
          acknowledgment_confirmed?: boolean
          admin_notes?: string | null
          availability_preference?: string | null
          backup_rental_date?: string | null
          contact_info?: string
          created_at?: string
          customer_name?: string
          dress_id?: string
          has_conflicts?: boolean | null
          id?: string
          owner_confirmed_at?: string | null
          owner_contact_notes?: string | null
          owner_contacted_at?: string | null
          preferred_rental_date?: string
          priority_level?: string
          questions_concerns?: string | null
          queue_position?: number | null
          request_status?: string
          request_type?: string
          tracking_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "dress_requests_dress_id_fkey"
            columns: ["dress_id"]
            isOneToOne: false
            referencedRelation: "dresses"
            referencedColumns: ["id"]
          },
        ]
      }
      dresses: {
        Row: {
          color: string | null
          color_2_optional: string | null
          created_at: string
          dress_brand: string | null
          dress_image_url: string | null
          dress_notes: string | null
          dress_number: string
          dress_number_numeric: number | null
          dress_owner: string | null
          dress_owner_phone: string | null
          dress_size: string | null
          id: string
          length: string | null
          profit_percentage_company: number
          profit_percentage_owner: number
          rent_or_sale: string | null
          rent_price: number | null
          rental_availability: boolean | null
          sale_price: number | null
          second_size_optional: string | null
          second_size_owner: string | null
          size: string | null
          try_on_availability: boolean | null
          type: string | null
          updated_at: string
        }
        Insert: {
          color?: string | null
          color_2_optional?: string | null
          created_at?: string
          dress_brand?: string | null
          dress_image_url?: string | null
          dress_notes?: string | null
          dress_number: string
          dress_number_numeric?: number | null
          dress_owner?: string | null
          dress_owner_phone?: string | null
          dress_size?: string | null
          id?: string
          length?: string | null
          profit_percentage_company: number
          profit_percentage_owner: number
          rent_or_sale?: string | null
          rent_price?: number | null
          rental_availability?: boolean | null
          sale_price?: number | null
          second_size_optional?: string | null
          second_size_owner?: string | null
          size?: string | null
          try_on_availability?: boolean | null
          type?: string | null
          updated_at?: string
        }
        Update: {
          color?: string | null
          color_2_optional?: string | null
          created_at?: string
          dress_brand?: string | null
          dress_image_url?: string | null
          dress_notes?: string | null
          dress_number?: string
          dress_number_numeric?: number | null
          dress_owner?: string | null
          dress_owner_phone?: string | null
          dress_size?: string | null
          id?: string
          length?: string | null
          profit_percentage_company?: number
          profit_percentage_owner?: number
          rent_or_sale?: string | null
          rent_price?: number | null
          rental_availability?: boolean | null
          sale_price?: number | null
          second_size_optional?: string | null
          second_size_owner?: string | null
          size?: string | null
          try_on_availability?: boolean | null
          type?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      founder_profits: {
        Row: {
          created_at: string
          founder_name: string
          id: string
          profit_amount: number
          profit_date: string
          rental_id: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          founder_name: string
          id?: string
          profit_amount: number
          profit_date: string
          rental_id?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          founder_name?: string
          id?: string
          profit_amount?: number
          profit_date?: string
          rental_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "founder_profits_rental_id_fkey"
            columns: ["rental_id"]
            isOneToOne: false
            referencedRelation: "rentals"
            referencedColumns: ["id"]
          },
        ]
      }
      instagram_imports: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          import_date: string
          import_status: string
          posts_fetched: number
          posts_imported: number
          posts_updated: number
        }
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          import_date?: string
          import_status?: string
          posts_fetched?: number
          posts_imported?: number
          posts_updated?: number
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          import_date?: string
          import_status?: string
          posts_fetched?: number
          posts_imported?: number
          posts_updated?: number
        }
        Relationships: []
      }
      messages: {
        Row: {
          created_at: string
          customer_name: string
          id: string
          message_content: string
          rental_id: string | null
          status: string
          timestamp: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          customer_name: string
          id?: string
          message_content: string
          rental_id?: string | null
          status?: string
          timestamp?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          customer_name?: string
          id?: string
          message_content?: string
          rental_id?: string | null
          status?: string
          timestamp?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_rental_id_fkey"
            columns: ["rental_id"]
            isOneToOne: false
            referencedRelation: "rentals"
            referencedColumns: ["id"]
          },
        ]
      }
      owner_requests: {
        Row: {
          created_at: string
          dress_id: string
          dropoff_scheduled_time: string | null
          id: string
          notes: string | null
          owner_response: string | null
          request_status: string
          requested_dates: Json
          requester_name: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          dress_id: string
          dropoff_scheduled_time?: string | null
          id?: string
          notes?: string | null
          owner_response?: string | null
          request_status?: string
          requested_dates: Json
          requester_name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          dress_id?: string
          dropoff_scheduled_time?: string | null
          id?: string
          notes?: string | null
          owner_response?: string | null
          request_status?: string
          requested_dates?: Json
          requester_name?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "owner_requests_dress_id_fkey"
            columns: ["dress_id"]
            isOneToOne: false
            referencedRelation: "dresses"
            referencedColumns: ["id"]
          },
        ]
      }
      rentals: {
        Row: {
          confirmed_with_owner: boolean | null
          created_at: string
          damage_status: string | null
          dress_id: string
          drop_off_time: string | null
          gave_to_renter: boolean | null
          got_from_owner: boolean | null
          got_from_renter: boolean | null
          id: string
          paid_company: boolean | null
          paid_owner: boolean | null
          pickup_time: string | null
          rental_end_date: string
          rental_start_date: string
          renter_name: string
          returned_to_owner: boolean | null
          status: string
          updated_at: string
        }
        Insert: {
          confirmed_with_owner?: boolean | null
          created_at?: string
          damage_status?: string | null
          dress_id: string
          drop_off_time?: string | null
          gave_to_renter?: boolean | null
          got_from_owner?: boolean | null
          got_from_renter?: boolean | null
          id?: string
          paid_company?: boolean | null
          paid_owner?: boolean | null
          pickup_time?: string | null
          rental_end_date: string
          rental_start_date: string
          renter_name: string
          returned_to_owner?: boolean | null
          status?: string
          updated_at?: string
        }
        Update: {
          confirmed_with_owner?: boolean | null
          created_at?: string
          damage_status?: string | null
          dress_id?: string
          drop_off_time?: string | null
          gave_to_renter?: boolean | null
          got_from_owner?: boolean | null
          got_from_renter?: boolean | null
          id?: string
          paid_company?: boolean | null
          paid_owner?: boolean | null
          pickup_time?: string | null
          rental_end_date?: string
          rental_start_date?: string
          renter_name?: string
          returned_to_owner?: boolean | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "rentals_dress_id_fkey"
            columns: ["dress_id"]
            isOneToOne: false
            referencedRelation: "dresses"
            referencedColumns: ["id"]
          },
        ]
      }
      site_customization: {
        Row: {
          background_colors: Json | null
          background_images: Json | null
          background_pattern: string | null
          color_theme: Json | null
          created_at: string
          hero_images: Json | null
          id: string
          updated_at: string
        }
        Insert: {
          background_colors?: Json | null
          background_images?: Json | null
          background_pattern?: string | null
          color_theme?: Json | null
          created_at?: string
          hero_images?: Json | null
          id?: string
          updated_at?: string
        }
        Update: {
          background_colors?: Json | null
          background_images?: Json | null
          background_pattern?: string | null
          color_theme?: Json | null
          created_at?: string
          hero_images?: Json | null
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      calculate_queue_position: {
        Args: { request_dress_id: string; request_date: string }
        Returns: number
      }
      generate_tracking_id: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
