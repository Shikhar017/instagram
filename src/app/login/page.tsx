import Footer from "@/components/Footer";
import LoginForm from "@/components/LoginForm";
import PhonePreview from "@/components/PhonePreview";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-black flex flex-col">
      <div className="flex-1 flex items-center justify-center px-6">
        <div className="flex items-center justify-center gap-10 xl:gap-20">
          <PhonePreview />

          <div className="w-[350px]">
            <LoginForm />
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}