import { describe, it, expect } from 'vitest'
import { AuthError } from './AuthError'

describe('AuthError', () => {
    it('should be instance of Error', () => {
        const error = new AuthError('Something went wrong')
        expect(error).toBeInstanceOf(Error)
        expect(error.message).toBe('Something went wrong')
    })
})
