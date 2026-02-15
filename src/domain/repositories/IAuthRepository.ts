import { User } from '../entities/User';

export interface IAuthRepository {
    login(email: string, password: string): Promise<User>;
    // logout(): Promise<void>; // Future scope
    // getCurrentUser(): Promise<User | null>; // Future scope
}
