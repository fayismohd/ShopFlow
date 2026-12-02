import BrandPanel from "./brand-panel";
import LoginPanel from "./login-panel";

export default function LoginPage() {
  return (
    <main className="grid min-h-screen w-full grid-cols-1 bg-[#09090d] text-white lg:grid-cols-[58%_42%]">
      <BrandPanel />
      <LoginPanel />
    </main>
  );
}
