import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import Credentials from "next-auth/providers/credentials";

export const { handlers, auth, signIn, signOut } = NextAuth({
    providers: [
        Google({
            clientId: process.env.GOOGLE_CLIENT_ID as string,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
        }),
        Credentials({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "email", placeholder: "user@example.com" },
                password: { label: "Password", type: "password" },
            },
            async authorize(credentials) {
                if (!credentials) {
                    throw new Error("No credentials provided");
                }
                const res = await fetch(`${(process.env.INTERNAL_API_URL ?? process.env.NEXT_PUBLIC_API_URL)}/auth/login`, {
                    method: "POST",
                    body: JSON.stringify(credentials),
                });
                if (!res.ok) return null

                const data = await res.json();
                
                return {
                    id: data.id,
                    email: data.email,
                    accessToken: data.accessToken,
                    refreshToken: data.refreshToken,
                    expiresAt: data.expiresAt,
                }
            },
        })  
    ],

    session: {
        strategy: "jwt",
    },
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.accessToken = (user as any).accessToken as string;
            }
            return token;
        },

        async session({ session, token }) {
            session.accessToken = token.accessToken as string
            return session
          },
    }
});