import { type conversations } from './convo.json'

export type ChatUser = (typeof conversations)[number] & {
  autoReply?: boolean
}
export type Convo = ChatUser['messages'][number] & {
  type?: 'text' | 'image' | 'file'
  fileUrl?: string
  read?: boolean
}
