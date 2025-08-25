import { atom } from 'recoil'

export type User = {
    id: string
    name: string
    email: string
} | null

export const userState = atom<User>({
  key: 'userState',
  default: null,
})


