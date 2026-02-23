import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import clientPromise from "@/lib/mongodb";
import { redirect } from "next/navigation";
import EditProfileForm from "@/components/EditProfile";

export default async function SettingsPage() {
    const session = await getServerSession(authOptions);

    // If not logged in, send them to login
    if (!session) {
        redirect("/login");
    }

    const client = await clientPromise;
    const db = client.db();
    
    // Fetch the logged-in user's data
    const user = await db.collection("users").findOne({ 
        email: session.user.email 
    });

    return (
        <div className="min-h-screen bg-[#000d1a] text-white py-12 px-6">
            <div className="max-w-2xl mx-auto">
                <h1 className="text-3xl font-black mb-8">Account Settings</h1>
                
                {/* We pass the plain user object to our Client Component */}
                <EditProfileForm user={JSON.parse(JSON.stringify(user))} />
            </div>
        </div>
    );
}