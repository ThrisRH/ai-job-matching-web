import LogoutButton from "../components/feature/auth/logout";
import SignIn from "../components/feature/auth/sign-in";

export default function Home() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100vh",
      }}
    >
      <SignIn />
      <p>d</p>
      <LogoutButton />
    </div>
  );
}
