import NextAuth from "next-auth";
import GitHubProvider from "next-auth/providers/github";
import GoogleProvider from 'next-auth/providers/google';
import CredentialsProvider from "next-auth/providers/credentials";
import { MongoDBAdapter } from "@auth/mongodb-adapter";
import clientPromise from "@/lib/mongodb";
import bcrypt from "bcryptjs";

export const authOptions = {
    adapter: MongoDBAdapter(clientPromise),
    providers: [
        GitHubProvider({
            clientId: process.env.GITHUB_ID,
            clientSecret: process.env.GITHUB_SECRET
        }),
        GoogleProvider({
            clientId: process.env.GOOGLE_ID,
            clientSecret: process.env.GOOGLE_SECRET
        }),
        CredentialsProvider({
            id: "login", 
            name: "Credentials",
            async authorize(credentials) {
                const client = await clientPromise;
                const db = client.db();
                const user = await db.collection("users").findOne({ email: credentials.email });
                if (!user) throw new Error("No user found");
                const isPasswordCorrect = await bcrypt.compare(credentials.password, user.password);
                if (!isPasswordCorrect) throw new Error("Invalid password");
                return { id: user._id.toString(), email: user.email, name: user.name };
            }
        }),
        CredentialsProvider({
            id: "signup",
            name: "Signup",
            async authorize(credentials) {
                const client = await clientPromise;
                const db = client.db();
                const existingUser = await db.collection("users").findOne({ email: credentials.email });
                if (existingUser) throw new Error("User already exists");
                const hashedPassword = await bcrypt.hash(credentials.password, 10);
                const result = await db.collection("users").insertOne({
                    name: credentials.name || "New User",
                    email: credentials.email,
                    password: hashedPassword,
                    isCreator: false, // Default state
                    createdAt: new Date(),
                });
                return { id: result.insertedId.toString(), email: credentials.email, name: credentials.name };
            }
        }),
    ],
    session: { strategy: "jwt" },
    callbacks: {
        async jwt({ token, user }) {
            if (user) token.id = user.id;

            // FETCH FRESH DATA: This tells MongoDB to send the profile/cover pics to the session
            const client = await clientPromise;
            const db = client.db();
            const dbUser = await db.collection("users").findOne({ email: token.email });

            if (dbUser) {
                token.isCreator = dbUser.isCreator || false;
                token.username = dbUser.username || "";
                token.profilePic = dbUser.profilePic || "";
                token.coverPic = dbUser.coverPic || "";
            }
            return token;
        },
        async session({ session, token }) {
            if (session.user) {
                session.user.id = token.id;
                session.user.isCreator = token.isCreator;
                session.user.username = token.username;
                session.user.profilePic = token.profilePic;
                session.user.coverPic = token.coverPic;
            }
            return session;
        }
    },
    secret: process.env.NEXTAUTH_SECRET,
    pages: { signIn: '/login' }
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };