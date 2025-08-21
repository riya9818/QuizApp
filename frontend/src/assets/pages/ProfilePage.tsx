import axios from "axios";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import "../styles/ProfilePage.css";

function ProfilePage() {
  const token = localStorage.getItem("token"); // JWT from login
  const defaultValues = {
    name: "",
    bio: "",
    email: "",
    skills: "",
    github: "",
    linkedin: "",
    portfolioUrl: "",
    profilePicture: "",
    config: { mode: "view" },
  };

  const methods = useForm({ defaultValues });
  const { watch, reset, setValue, register, handleSubmit } = methods;
  const [profileImg, setProfileImg] = useState<File | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const data = watch();

  // Fetch current user profile
  const fetchProfile = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/user/profile/me", {
        headers: { Authorization: `Bearer ${token}` },
      });
      reset({
        name: res.data.user?.name || "",
        email: res.data.user?.email || "",
        bio: res.data.profile?.bio || "",
        skills: res.data.profile?.skills?.map((s: any) => s.name).join(", ") || "",
        github: res.data.profile?.github || "",
        linkedin: res.data.profile?.linkedin || "",
        portfolioUrl: res.data.profile?.portfolioUrl || "",
        profilePicture: res.data.profile?.profilePicture || "",
        config: { mode: "view" },
      });
    } catch (err) {
      console.error(err);
      setError("Failed to fetch profile. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const OnClickEdit = () => setValue("config.mode", "edit");
  const GoBackButton = () => setValue("config.mode", "view");

  // Submit updates to backend
  const onSubmit = async (formData: any) => {
    try {
      setError("");
      const payload = new FormData();
      payload.append("bio", formData.bio);
      payload.append(
        "skills",
        JSON.stringify(
          formData.skills.split(",").map((s: string) => ({
            name: s.trim(),
            level: "Beginner",
          }))
        )
      );
      payload.append("github", formData.github);
      payload.append("linkedin", formData.linkedin);
      payload.append("portfolioUrl", formData.portfolioUrl);
      if (profileImg) payload.append("profileImg", profileImg);

      await axios.put("http://localhost:5000/user/profile", payload, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Profile updated successfully!");
      setValue("config.mode", "view");
      fetchProfile(); // refresh data after update
    } catch (err) {
      console.error(err);
      setError("Error updating profile. Check console for details.");
    }
  };

  if (loading) return <p>Loading profile...</p>;

  return (
    <div className="profile-page">
      {error && <div className="error">{error}</div>}
      <div className="profile-container">
        <div className="profile-header">
          <div className="profile-pic">
            {data?.profilePicture ? (
              <img
                src={`http://localhost:5000${data.profilePicture}`}
                alt="Profile"
                width={80}
                height={80}
              />
            ) : (
              data?.name?.charAt(0)
            )}
          </div>
          <div className="profile-info">
            <div className="profile-top-row">
              <h1>{data?.name}</h1>
              {data?.config?.mode === "view" && (
                <button className="btn btn-primary" onClick={OnClickEdit}>
                  Edit Profile
                </button>
              )}
            </div>

            <div className="profile-bio">
              <p>{data?.bio}</p>
              <p><b>Skills:</b> {data?.skills}</p>
              <p><b>Email:</b> {data?.email}</p>
              <p><b>GitHub:</b> {data?.github}</p>
              <p><b>LinkedIn:</b> {data?.linkedin}</p>
              <p><b>Portfolio:</b> {data?.portfolioUrl}</p>
            </div>
          </div>
        </div>

        {data?.config?.mode === "edit" && (
          <form className="edit-form" onSubmit={handleSubmit(onSubmit)}>
            <textarea {...register("bio")} placeholder="Bio" />
            <input {...register("skills")} placeholder="Skills (comma-separated)" />
            <input {...register("github")} placeholder="GitHub URL" />
            <input {...register("linkedin")} placeholder="LinkedIn URL" />
            <input {...register("portfolioUrl")} placeholder="Portfolio URL" />
            <input
              type="file"
              onChange={(e) => setProfileImg(e.target.files?.[0] || null)}
            />
            <div className="profile-buttons">
              <button type="button" className="btn btn-secondary" onClick={GoBackButton}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">Update</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default ProfilePage;
