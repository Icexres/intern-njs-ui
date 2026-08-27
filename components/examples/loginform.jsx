import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function LoginForm() {
  return (
    <Card className="w-full">
      <form className="flex flex-col gap-lg">
        <div>
          <h1 className="text-2xl font-semibold">
            Login
          </h1>

          <p className="mt-sm text-sm text-muted">
            Enter your credentials to continue.
          </p>
        </div>

        <div className="flex flex-col gap-md">
          <Input
            label="Email"
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
          />

          <Input
            label="Password"
            id="password"
            name="password"
            type="password"
            placeholder="Enter your password"
          />
        </div>

        <Button type="submit">
          Login
        </Button>
      </form>
    </Card>
  );
}
