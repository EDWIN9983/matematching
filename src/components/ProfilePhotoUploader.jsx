import { useState } from "react";
import { auth, db, storage } from "../firebase";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { doc, updateDoc } from "firebase/firestore";

export default function ProfilePhotoUploader({ photoURL }) {
    const [uploading, setUploading] = useState(false);

    const uploadPhoto = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setUploading(true);

        const storageRef = ref(storage, `profiles/${auth.currentUser.uid}`);
        await uploadBytes(storageRef, file);
        const url = await getDownloadURL(storageRef);

        await updateDoc(doc(db, "users", auth.currentUser.uid), {
            photoURL: url,
            photoUploaded: true,
        });

        setUploading(false);
        window.location.reload(); // simple refresh for now
    };

    return (
        <div className="photo-uploader">
            <div className="photo-preview">
                {photoURL ? (
                    <img src={photoURL} alt="Profile" />
                ) : (
                    <div className="photo-placeholder">Add photo</div>
                )}
            </div>

            <label className="upload-btn">
                {uploading ? "Uploading..." : "Upload photo"}
                <input type="file" hidden accept="image/*" onChange={uploadPhoto} />
            </label>
        </div>
    );
}
