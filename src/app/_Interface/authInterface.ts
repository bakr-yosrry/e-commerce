export interface sucssesLogin {
  message: string
  user: Userinterface
  token: string
}

export interface failLogin {
  message: string
  statusMes: string
}

export interface Userinterface {
  name: string
  email: string
  role: string
}
