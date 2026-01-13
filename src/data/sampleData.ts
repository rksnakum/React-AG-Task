export type UserRow = {
  id: number
  name: string
  email: string
  role: string
  status: 'Active' | 'Inactive'
  createdAt: string
}

export const sampleData: UserRow[] = Array.from({ length: 20 }).map((_, i) => ({
  id: i + 1,
  name: `User ${i + 1}`,
  email: `user${i + 1}@example.com`,
  role: i % 3 === 0 ? 'Admin' : 'User',
  status: i % 2 === 0 ? 'Active' : 'Inactive',
  createdAt: '2024-01-10',
}))
