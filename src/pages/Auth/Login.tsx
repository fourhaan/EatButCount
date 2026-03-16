import { useState, type ChangeEvent, type FormEvent } from "react";
import { supabase } from "../../lib/supabaseClient";
import { NavLink, useNavigate } from "react-router-dom";
import AuthLayout from "../../components/layout/AuthLayout";
import AuthCard from "../../components/layout/AuthCard";
import Button from "../../components/ui/Button";
import TextInput from "../../components/ui/TextInput";
import ThemeToggle from "../../components/ui/ThemeToggle";

type Props = {};

const Login = (_props: Props) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    setFormData((prevFormData) => {
      return {
        ...prevFormData,
        [event.target.name]: event.target.value,
      };
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = formData.email.trim();
    const password = formData.password;

    if (!email || !password) {
      alert("Please fill in email and password.");
      return;
    }

    try {
      setIsSubmitting(true);
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        alert(error.message);
        return;
      }

      const accessToken = data.session?.access_token;
      if (accessToken) {
        sessionStorage.setItem("token", accessToken);
      }
      navigate("/home");
    } catch (error) {
      alert(error instanceof Error ? error.message : String(error));
    } finally {
      setIsSubmitting(false);
    }
  }
  return (
    <AuthLayout topRight={<ThemeToggle />}>
      <AuthCard
        title="Welcome back"
        subtitle="Log in to continue tracking your macros."
        footer={
          <>
            New here?{" "}
            <NavLink className="font-semibold text-white" to="/signup">
              Create an account
            </NavLink>
          </>
        }
      >
        <form
          className="space-y-4"
          method="post"
          noValidate
          onSubmit={handleSubmit}
        >
          <TextInput
            label="Email"
            placeholder="you@example.com"
            name="email"
            value={formData.email}
            onChange={handleChange}
            type="email"
            autoComplete="email"
            inputMode="email"
            required
          />

          <TextInput
            label="Password"
            placeholder="Your password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            autoComplete="current-password"
            minLength={8}
            required
          />

          <Button className="w-full" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Signing in..." : "Sign in"}
          </Button>
        </form>
      </AuthCard>
    </AuthLayout>
  );
};

export default Login;
