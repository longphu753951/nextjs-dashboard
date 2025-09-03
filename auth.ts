import NextAuth from 'next-auth';
import type { User } from '@/app/lib/definitions';
import { authConfig } from './auth.config';
import {z} from "zod";
import Credentials from "next-auth/providers/credentials";
import postgres from "postgres";
import bcrypt from 'bcrypt';

const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

async function getUser(email: string) {
    try {
        const user = await sql<User[]>`SELECT * FROM users WHERE email = ${email}`;
        return user[0];
    } catch (e) {
        console.error('Error fetching user:', e);
        return null;
    }
}

export const { auth, signIn, signOut } = NextAuth({
    ...authConfig,
    secret: process.env.AUTH_SECRET,
    providers: [Credentials({
        async authorize(credentials) {
            const parsedCredentials = z.object({
                email: z.string().email(),
                password: z.string().min(6)
            }).safeParse(credentials);

            if(parsedCredentials.success) {
                const {email, password} = parsedCredentials.data;
                const user = await getUser(email);
                if(!user) return null;
                const isPasswordValid = await bcrypt.compare(password, user.password);
                if(isPasswordValid) return user;
            }
            console.log('Invalid credentials');
            return null;
        }
    })],
});