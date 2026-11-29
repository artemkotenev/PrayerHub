export interface Profile {
    id: string;
    first_name: string;
    last_name: string;
    email: string;
    avatar_url: string;
    role: string;
  }

export interface Message {
    id: string;
    created_at: string;
    sender_id: string;
    group_id: string;
    content: string;
    sender_name: string;
    file_url: string;
}
export interface Group {
    group_id: string;
    group_name: string;
    avatar_url: string;
}