import { useState } from "react";

const steps = [
  {
    id: 1,
    title: "Personal details",
    description: "Start with the basics so we can know a little about you.",
    fields: [
      {
        name: "fullName",
        label: "Full name",
        type: "text",
        placeholder: "Enter your full name",
        validate: (value) => {
          if (!value.trim()) return "Full name is required.";
          if (value.trim().length < 3) return "Full name must be at least 3 characters.";
          return "";
        },
      },
      {
        name: "username",
        label: "Username",
        type: "text",
        placeholder: "Choose a username",
        validate: (value) => {
          if (!value.trim()) return "Username is required.";
          if (value.trim().length < 4) return "Username must be at least 4 characters.";
          return "";
        },
      },
      {
        name: "age",
        label: "Age",
        type: "number",
        placeholder: "Enter your age",
        validate: (value) => {
          if (!value.trim()) return "Age is required.";
          const age = Number(value);
          if (Number.isNaN(age)) return "Age must be a number.";
          if (age < 18) return "Age must be 18 or above.";
          return "";
        },
      },
    ],
  },
  {
    id: 2,
    title: "Contact information",
    description: "Add the best ways for us to reach you.",
    fields: [
      {
        name: "email",
        label: "Email",
        type: "email",
        placeholder: "you@example.com",
        validate: (value) => {
          if (!value.trim()) return "Email is required.";
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Enter a valid email address.";
          return "";
        },
      },
      {
        name: "phone",
        label: "Phone number",
        type: "tel",
        placeholder: "Enter your phone number",
        validate: (value) => {
          if (!value.trim()) return "Phone number is required.";
          if (!/^\d{10}$/.test(value)) return "Phone number must be exactly 10 digits.";
          return "";
        },
      },
      {
        name: "city",
        label: "City",
        type: "text",
        placeholder: "Enter your city",
        validate: (value) => {
          if (!value.trim()) return "City is required.";
          return "";
        },
      },
    ],
  },
  {
    id: 3,
    title: "Profile details",
    description: "Finish up with a few extra details for your profile.",
    fields: [
      {
        name: "occupation",
        label: "Occupation",
        type: "text",
        placeholder: "What do you do?",
        validate: (value) => {
          if (!value.trim()) return "Occupation is required.";
          return "";
        },
      },
      {
        name: "company",
        label: "Company",
        type: "text",
        placeholder: "Where do you work?",
        validate: (value) => {
          if (!value.trim()) return "Company is required.";
          return "";
        },
      },
      {
        name: "bio",
        label: "Short bio",
        type: "text",
        placeholder: "Tell us something about yourself",
        validate: (value) => {
          if (!value.trim()) return "Short bio is required.";
          if (value.trim().length < 10) return "Short bio must be at least 10 characters.";
          return "";
        },
      },
    ],
  },
];

const initialFormData = {
  fullName: "",
  username: "",
  age: "",
  email: "",
  phone: "",
  city: "",
  occupation: "",
  company: "",
  bio: "",
};

const MultistepForm = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});

  const currentStep = steps[step - 1];
  const progress = (step / steps.length) * 100;

  const validateField = (field, value) => field.validate?.(value) || "";

  const validateStep = (stepIndex) => {
    const stepFields = steps[stepIndex - 1].fields;
    const nextErrors = {};

    stepFields.forEach((field) => {
      const message = validateField(field, formData[field.name]);
      if (message) {
        nextErrors[field.name] = message;
      }
    });

    setErrors((prev) => ({
      ...Object.fromEntries(
        stepFields.map((field) => [field.name, ""])
      ),
      ...prev,
      ...nextErrors,
    }));

    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    const activeField = currentStep.fields.find((field) => field.name === name);
    if (activeField) {
      const message = validateField(activeField, value);
      setErrors((prev) => ({
        ...prev,
        [name]: message,
      }));
    }
  };

  const handleNext = () => {
    if (!validateStep(step)) return;
    setStep((prev) => Math.min(prev + 1, steps.length));
  };

  const handlePrev = () => {
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validateStep(step)) return;
    console.log(formData);
    alert("Form submitted successfully!");
  };

  return (
    <div className="w-full max-w-4xl rounded-[32px] border border-white/20 bg-white/80 p-4 shadow-2xl shadow-slate-900/20 backdrop-blur md:p-8">
      <div className="rounded-[28px] bg-slate-950 px-5 py-6 text-white md:px-8 md:py-8">
        <div className="mb-8">
          <div className="mb-3 flex items-center justify-between text-sm text-slate-300">
            <span className="rounded-full bg-white/10 px-3 py-1 font-medium">
              Step {step} of {steps.length}
            </span>
            <span>{Math.round(progress)}% completed</span>
          </div>

          <div className="h-3 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-500 to-indigo-500 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="mt-4 flex gap-2">
            {steps.map((item) => (
              <div
                key={item.id}
                className={`h-2 flex-1 rounded-full transition-all ${
                  item.id <= step ? "bg-cyan-400" : "bg-white/10"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
            Multi step form
          </p>
          <h1 className="text-3xl font-bold md:text-4xl">{currentStep.title}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 md:text-base">
            {currentStep.description}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid gap-4 md:grid-cols-2">
            {currentStep.fields.map((field) => (
              <div
                key={field.name}
                className={field.name === "bio" ? "md:col-span-2" : ""}
              >
                <label
                  htmlFor={field.name}
                  className="mb-2 block text-sm font-medium text-slate-200"
                >
                  {field.label}
                </label>
                <input
                  id={field.name}
                  name={field.name}
                  type={field.type}
                  value={formData[field.name]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  className={`w-full rounded-2xl border bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:ring-2 ${
                    errors[field.name]
                      ? "border-rose-400 focus:border-rose-400 focus:ring-rose-400/30"
                      : "border-white/10 focus:border-cyan-400 focus:ring-cyan-400/30"
                  }`}
                />
                {errors[field.name] && (
                  <p className="mt-2 text-sm text-rose-300">{errors[field.name]}</p>
                )}
              </div>
            ))}
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
            <h2 className="mb-3 text-sm font-semibold text-cyan-300">
              Preview
            </h2>
            <div className="grid gap-3 text-sm text-slate-300 md:grid-cols-3">
              {currentStep.fields.map((field) => (
                <div key={field.name} className="rounded-2xl bg-slate-900/70 p-3">
                  <p className="text-xs uppercase tracking-wide text-slate-400">
                    {field.label}
                  </p>
                  <p className="mt-1 break-words text-sm font-medium text-white">
                    {formData[field.name] || "Not filled yet"}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:justify-between">
            <button
              type="button"
              onClick={handlePrev}
              disabled={step === 1}
              className="rounded-2xl border border-white/15 bg-white/5 px-5 py-3 font-medium text-slate-200 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>

            {step < steps.length ? (
              <button
                type="button"
                onClick={handleNext}
                className="rounded-2xl bg-cyan-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                Next step
              </button>
            ) : (
              <button
                type="submit"
                className="rounded-2xl bg-emerald-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-emerald-300"
              >
                Submit form
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default MultistepForm;
