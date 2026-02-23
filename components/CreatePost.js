"use client";
import { useState } from "react";

export const handleDelete = async (postId) => {
    if (!confirm("Are you sure you want to delete this post?")) return;
    
    const res = await fetch("/api/posts/delete", {
        method: "DELETE",
        body: JSON.stringify({ postId }),
        headers: { "Content-Type": "application/json" }
    });

    if (res.ok) {
        window.location.reload(); 
    }
};

export default function CreatePost({ user }) {
    const [content, setContent] = useState("");
    const [fileUrl, setFileUrl] = useState(""); // Changed from 'image' to 'fileUrl'
    const [fileType, setFileType] = useState(""); // To track if it's an image, video, or document
    const [minTier, setMinTier] = useState("public");
    const [loading, setLoading] = useState(false);
    const [uploading, setUploading] = useState(false);

    const handleUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setUploading(true);
        const formData = new FormData();
        formData.append("file", file);
        formData.append("upload_preset", process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET);
        
        // Use 'auto' to let Cloudinary handle videos and raw files
        const res = await fetch(`https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/auto/upload`, {
            method: "POST",
            body: formData
        });
        
        const data = await res.json();
        setFileUrl(data.secure_url);
        setFileType(data.resource_type); // Returns 'image', 'video', or 'raw'
        setUploading(false);
    };

    const handleSubmit = async () => {
        if (!content && !fileUrl) return alert("Please add some content or a file.");
        
        setLoading(true);
        await fetch("/api/posts/create", {
            method: "POST",
            body: JSON.stringify({ 
                content, 
                image: fileUrl, // Keeping key as 'image' for your existing DB schema
                fileType, 
                minTier, 
                creatorId: user._id 
            }),
        });
        window.location.reload();
    };

    return (
        <div className="bg-white/5 border border-white/10 p-6 rounded-4xl space-y-4">
            <textarea 
                placeholder="What's on your mind?" 
                className="w-full bg-transparent outline-none text-white resize-none h-24"
                onChange={(e) => setContent(e.target.value)}
            />
            
            {/* DYNAMIC MEDIA PREVIEW */}
            {fileUrl && (
                <div className="relative group">
                    {fileType === "image" && (
                        <img src={fileUrl} className="w-full h-64 object-cover rounded-2xl border border-white/10" alt="Preview" />
                    )}
                    {fileType === "video" && (
                        <video src={fileUrl} controls className="w-full rounded-2xl border border-white/10 max-h-80 bg-black" />
                    )}
                    {fileType === "raw" && (
                        <div className="flex items-center gap-3 p-4 bg-white/10 rounded-2xl border border-white/10">
                            <span className="text-2xl">📄</span>
                            <span className="text-sm text-gray-300 truncate">Document Attached</span>
                        </div>
                    )}
                    <button 
                        onClick={() => {setFileUrl(""); setFileType("");}}
                        className="absolute top-2 right-2 bg-black/60 text-white p-1 rounded-full hover:bg-red-500 transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>
            )}

            <div className="flex items-center justify-between border-t border-white/5 pt-4">
                <div className="flex gap-4 items-center">
                    <label className="cursor-pointer text-purple-400 font-bold text-xs uppercase flex items-center gap-2 hover:text-purple-300 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" /></svg>
                        {uploading ? "Uploading..." : "Attach Media"}
                        <input type="file" className="hidden" onChange={handleUpload} disabled={uploading} />
                    </label>
                    
                    <select 
                        className="bg-[#000d1a] text-xs text-gray-400 border border-white/10 rounded-lg p-1 outline-none cursor-pointer"
                        onChange={(e) => setMinTier(e.target.value)}
                    >
                        <option value="public">Public</option>
                        {user.tiers?.map(t => (
                            <option key={t.title} value={t.title}>{t.title}</option>
                        ))}
                    </select>
                </div>

                <button 
                    onClick={handleSubmit}
                    disabled={loading || uploading}
                    className="bg-white text-black px-6 py-2 rounded-full font-bold text-sm hover:bg-gray-200 transition-colors disabled:opacity-50"
                >
                    {loading ? "Posting..." : "Post"}
                </button>
            </div>
        </div>
    );
}