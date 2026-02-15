import { describe, it, expect } from 'vitest'
import { User } from './User'

describe('User Entity', () => {
    it('should create a valid user', () => {
        const user = new User('123', 'test@example.com', 'admin')
        expect(user.id).toBe('123')
        expect(user.email).toBe('test@example.com')
        expect(user.role).toBe('admin')
    })
})
