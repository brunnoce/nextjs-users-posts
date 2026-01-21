export type UserDTO = {
  id: number
  name: string
  username: string
  email: string
  phone: string
  address: {
    city: string
    street: string
  }
  company: {
    name: string
  }
}
