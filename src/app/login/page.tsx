import { LoginForm } from "@/modules/auth/components/LoginForm";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-gray-50/50">
      <div className="mb-8 flex flex-col items-center">
        <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center shadow-lg mb-4">
          <span className="text-white text-3xl font-bold">$</span>
        </div>
        <h1 className="text-3xl font-extrabold text-foreground tracking-tight">MoneyManager</h1>
        <p className="text-muted-foreground mt-2">Take control of your finances today.</p>
      </div>
      <LoginForm />
    </main>
  );
}
