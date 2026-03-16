import { useState, type ChangeEvent, type FormEvent } from "react";
import { supabase } from "../../lib/supabaseClient";
import { NavLink, useNavigate } from "react-router-dom";
import AuthLayout from "../../components/layout/AuthLayout";
import AuthCard from "../../components/layout/AuthCard";
import Button from "../../components/ui/Button";
import TextInput from "../../components/ui/TextInput";
import ThemeToggle from "../../components/ui/ThemeToggle";
import VerticalSlider from "../../components/ui/VerticalSlider";
import DateInput from "../../components/ui/DateInput";
import RadioGroup from "../../components/ui/RadioGroup";
import CheckboxGroup from "../../components/ui/CheckboxGroup";

type Props = {};

const GENDER_OPTIONS = [
  { label: "Male", value: "male" },
  { label: "Female", value: "female" },
  { label: "Other", value: "other" },
];
const DISEASE_OPTIONS = [
  { label: "Diabetes", value: "diabetes" },
  { label: "Hypertension", value: "hypertension" },
  { label: "Heart Disease", value: "heart_disease" },
  { label: "None", value: "none" },
];

const SignUp = (_props: Props) => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    height: 170,
    weight: 70,
    dob: "",
    gender: "",
    diseases: [] as string[],
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const { name, value, type, checked } = event.target;
    setFormData((prev) => {
      if (type === "checkbox") {
        let diseases = prev.diseases;
        if (checked) {
          diseases = [...diseases, value];
        } else {
          diseases = diseases.filter((d) => d !== value);
        }
        return { ...prev, diseases };
      }
      return { ...prev, [name]: value };
    });
  }

  function handleSliderChange(name: "height" | "weight", value: number) {
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleRadioChange(name: "gender", value: string) {
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function handleNextStep(e: FormEvent) {
    e.preventDefault();
    if (step === 1) {
      // Validate name, email, password
      const { name, email, password } = formData;
      if (!name.trim() || !email.trim() || !password) {
        alert("Please fill in name, email, and password.");
        return;
      }
      setStep(2);
    } else if (step === 2) {
      setStep(3);
    } else if (step === 3) {
      setIsSubmitting(true);
      try {
        // Sign up user in Supabase
        const { data: signUpData, error: signUpError } =
          await supabase.auth.signUp({
            email: formData.email,
            password: formData.password,
          });
        if (signUpError) {
          alert(signUpError.message);
          setIsSubmitting(false);
          return;
        }
        const user = signUpData.user;
        // Insert profile
        // Map diseases array to boolean columns
        const hasDisease = (disease: string) =>
          formData.diseases.includes(disease);
        const { error: profileError } = await supabase.from("users").insert([
          {
            id: user?.id,
            name: formData.name,
            email: formData.email,
            height: formData.height,
            weight: formData.weight,
            dob: formData.dob,
            gender: formData.gender,
            diabetes: hasDisease("diabetes"),
            heart_disease: hasDisease("heart_disease"),
            hypertension: hasDisease("hypertension"),
          },
        ]);
        if (profileError) {
          alert(profileError.message);
          setIsSubmitting(false);
          return;
        }
        // Success: redirect to home
        const accessToken = signUpData.session?.access_token;
        if (accessToken) {
          sessionStorage.setItem("token", accessToken);
        }
        navigate("/home");
      } catch (err: any) {
        alert(err.message || "Something went wrong.");
        setIsSubmitting(false);
      }
    }
  }

  function handlePrevStep() {
    setStep((s) => Math.max(1, s - 1));
  }
  return (
    <AuthLayout topRight={<ThemeToggle />}>
      <AuthCard
        title="Create your account"
        subtitle="Start tracking macros in seconds."
        footer={
          <>
            Already have an account?{" "}
            <NavLink className="font-semibold text-white" to="/">
              Log in
            </NavLink>
          </>
        }
      >
        <form
          className="space-y-6"
          method="post"
          noValidate
          onSubmit={handleNextStep}
        >
          {step === 1 && (
            <>
              <TextInput
                label="Full name"
                placeholder="Your name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                autoComplete="name"
                required
              />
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
                placeholder="At least 8 characters"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                autoComplete="new-password"
                minLength={8}
                required
              />
              <Button className="w-full" type="submit">
                Next
              </Button>
            </>
          )}
          {step === 2 && (
            <>
              <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
                <VerticalSlider
                  label="Height"
                  min={120}
                  max={220}
                  step={1}
                  value={formData.height}
                  onChange={(e) =>
                    handleSliderChange("height", Number(e.target.value))
                  }
                  unit="cm"
                />
                <VerticalSlider
                  label="Weight"
                  min={30}
                  max={200}
                  step={1}
                  value={formData.weight}
                  onChange={(e) =>
                    handleSliderChange("weight", Number(e.target.value))
                  }
                  unit="kg"
                />
              </div>
              <div className="flex gap-4">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={handlePrevStep}
                >
                  Back
                </Button>
                <Button type="submit">Next</Button>
              </div>
            </>
          )}
          {step === 3 && (
            <>
              <DateInput
                label="Date of Birth"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
                required
              />
              <RadioGroup
                label="Gender"
                name="gender"
                options={GENDER_OPTIONS}
                value={formData.gender}
                onChange={(val) => handleRadioChange("gender", val)}
              />
              <CheckboxGroup
                label="Do you have any of these conditions?"
                name="diseases"
                options={DISEASE_OPTIONS}
                values={formData.diseases}
                onChange={(vals) =>
                  setFormData((prev) => ({ ...prev, diseases: vals }))
                }
              />
              <div className="flex gap-4">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={handlePrevStep}
                >
                  Back
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Creating..." : "Create account"}
                </Button>
              </div>
            </>
          )}
        </form>
      </AuthCard>
    </AuthLayout>
  );
};

export default SignUp;
