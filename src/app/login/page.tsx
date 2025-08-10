
import { AuthForm } from '@/components/auth-form';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';

export default function LoginPage() {
  return (
    <div className="bg-background text-foreground min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-grow flex items-center justify-center container mx-auto px-4">
        <div className="w-full max-w-md">
          <AuthForm />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
