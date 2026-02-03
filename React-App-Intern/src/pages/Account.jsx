import { useState } from "react";

function Account() {
  const [profileImage, setProfileImage] = useState(
    "https://i.pravatar.cc/150?img=47"
  );

  // handle image change
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfileImage(URL.createObjectURL(file));
    }
  };

  return (
    <div className="container">
      <h2 className="title">Account Settings</h2>

      <div className="profile">
        <div className="image-wrapper">
          <img src={profileImage} alt="profile" />

          <label className="camera-icon">
            📷
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              hidden
            />
          </label>
        </div>

        <div>
          <h3>Jenny Joe</h3>
          <p className="email">jennifer@gmail.com</p>
        </div>
      </div>

      <p className="description">
        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
        Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et
        Dolore Magna Aliquyam Erat, Sed Diam
      </p>

      <hr className="divider" />
    </div>
  );
}

export default Account;
