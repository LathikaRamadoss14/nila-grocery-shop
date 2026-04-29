import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [edit, setEdit] = useState(false);

  const token = localStorage.getItem("token");

  const navigate = useNavigate();

  // Get User Profile
  const fetchProfile = async () => {
    const res = await fetch("http://localhost:3000/auth/signUp", {
      method: "GET",
      headers: {
        authorization: token,
      },
    });

    const data = await res.json();
    setUser(data);
    setName(data.name);
    setEmail(data.email);
  };

  useEffect(() => {
    (async () => {
      await fetchProfile();
    })();
  }, []);

  //Put Update User Profile
  const updateProfile = async () => {
    const res = await fetch("http://localhost:3000/auth/signUp", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        authorization: token,
      },
      body: JSON.stringify({ name, email }),
    });

    const data = await res.json();
    //instant ui update
    toast.success("Profile Updated");
    setUser(data.user);
    setEdit(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    toast.success("Logout successfully");
    window.location.href = "/login";
  };

  if (!token) {
    return (
      <div className="text-center mt-5 animate-fade-in-up">
        <h2 className="mt-5">Please login to view Profile</h2>
        <button className="btn btn-info mt-50" onClick={() => navigate("/login")}>
          Go to Login{" "}
        </button>
      </div>
    );
  } else {
    return (
      <>
        <Toaster />
        <div className="profile-page animate-fade-in-up">
          <div className="profile-wrapper">
            <h1>My Profile</h1>

            {edit ? (
              <div className="profile-card profile-edit-card">
                <label>
                  Name
                  <input
                    className="profile-input"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </label>
                <label>
                  Email
                  <input
                    className="profile-input"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </label>
                <div className="profile-btn-group">
                  <button
                    className="profile-btn profile-btn-primary"
                    onClick={updateProfile}
                  >
                    Save
                  </button>
                  <button
                    className="profile-btn"
                    onClick={() => setEdit(false)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="profile-card">
                {user ? (
                  <>
                    <div className="avatar-circle">
                      {user.name?.[0]?.toUpperCase() || "U"}
                    </div>
                    <h2>{user.name}</h2>
                    <p>
                      <strong>Email:</strong> {user.email}
                    </p>
                    <p>
                      <strong>Role:</strong> {user.role}
                    </p>
                    <div className="profile-btn-group">
                      <button
                        className="profile-btn profile-btn-primary"
                        onClick={() => setEdit(true)}
                      >
                        Edit Profile
                      </button>
                      <button className="profile-btn" onClick={handleLogout}>
                        Logout
                      </button>
                    </div>
                  </>
                ) : (
                  <h3>Loading profile...</h3>
                )}
              </div>
            )}
          </div>
        </div>
      </>
    );
  }
};

export default Profile;
