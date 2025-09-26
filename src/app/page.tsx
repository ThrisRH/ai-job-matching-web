import React from "react";
import SignIn from "../components/feature/auth/sign-in";
import LogoutButton from "../components/feature/auth/sign-out";

const page = () => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 24,
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100vh",
      }}
    >
      <SignIn />
      <LogoutButton />
    </div>
  );
};

export default page;
