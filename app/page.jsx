import Badge from "@/components/ui/Badge";
import LoginForm from "@/components/examples/loginform";

export default function Home() {
  return (
    <main className="min-h-screen bg-background p-lg">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-lg">

        {/* Header */}
        <header>
          <h1 className="text-3xl font-bold">
            UI Component Library
          </h1>

          <p className="mt-sm text-muted">
            Reusable React components built with design tokens.
          </p>
        </header>

        {/* Badge Section */}
        <section className="rounded-md border border-border bg-background p-lg">
          <h2 className="mb-md text-xl font-semibold">
            Badge
          </h2>

          <div className="flex flex-wrap gap-sm">
            <Badge>
              Default
            </Badge>

            <Badge variant="success">
              Active
            </Badge>

            <Badge variant="danger">
              Failed
            </Badge>
          </div>
        </section>

        {/* Login Form Section */}
        <section className="w-full">
          <h2 className="mb-md text-xl font-semibold">
            Login Form
          </h2>

          <LoginForm />
        </section>

      </div>
    </main>
  );
}
