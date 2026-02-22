import { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions :AuthOptions ={
  providers: [
    CredentialsProvider({
      name: "B-SHOP",

      credentials: {
        email: {
        },
        password: {
         
        },
      },

      async authorize(credentials) {
        const response = await fetch(
          "https://ecommerce.routemisr.com/api/v1/auth/signin",
          {
            method: "POST",
            body: JSON.stringify({
              email: credentials?.email,
              password: credentials?.password,
            }),
            headers: { "Content-Type": "application/json" },
          },
        );

        const data = await response.json();

        if (response.ok) {
          return {
            id: data.user.email,
            user: data.user,
            token: data.token,
          };
        } else {
          return null;
        }
      },
    }),
  ],
  pages: {
    signIn: "/login", 
    error: "/login",
  },
  secret: process.env.AUTH_SECRET_KEY,
   callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.accessToken = user.token; // 👈 خزّن التوكن
      }
      return token;
    },

    async session({ session, token }) {
      session.user.token = token.accessToken as string; // 👈 رجّعه
      return session;
    },
  },
  session: {
    strategy: "jwt",
  },

}