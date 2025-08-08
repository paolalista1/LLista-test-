
export interface DressRequest {
  id: string;
  customer_name: string;
  contact_info: string;
  dress_id: string;
  preferred_rental_date: string;
  backup_rental_date?: string;
  availability_preference?: string;
  questions_concerns?: string;
  acknowledgment_confirmed: boolean;
  request_status: 'pending' | 'owner_contacted' | 'approved' | 'converted_to_rental' | 'rejected' | 'dress_unavailable';
  admin_notes?: string;
  priority_level: 'normal' | 'high' | 'urgent';
  owner_contacted_at?: string;
  owner_confirmed_at?: string;
  owner_contact_notes?: string;
  request_type: 'rental' | 'try_on' | 'purchase';
  created_at: string;
  updated_at: string;
}

export interface DressRequestWithDress extends DressRequest {
  dress: {
    dress_number: string;
    color?: string;
    type?: string;
    dress_owner?: string;
    dress_owner_phone?: string;
    rent_price?: number;
    dress_image_url?: string;
  };
}

export interface CustomerUpload {
  id: string;
  request_id: string;
  upload_url: string;
  upload_type: 'reference_photo' | 'measurement_photo';
  created_at: string;
}
