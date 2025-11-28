import React from "react";

// Reusable useForm hook
// - initialValues: object with initial field values
// - onSubmit: function called with values when form is submitted
export function useForm(initialValues = {}, onSubmit = (v) => {}) {
  const [values, setValues] = React.useState(initialValues);

  // Called on every input change
  const handleChange = React.useCallback((e) => {
    const { name, value, type, checked } = e.target;
    const nextValue = type === "checkbox" ? checked : value;

    setValues((prev) => {
      const updated = { ...prev, [name]: nextValue };
      console.log("[useForm] field change:", name, "=", nextValue);
      return updated;
    });
  }, []);

  // Called when the form is submitted
  const handleSubmit = React.useCallback(
    (e) => {
      if (e && e.preventDefault) e.preventDefault();
      console.log("[useForm] form submit -> values:", values);
      onSubmit(values);
    },
    [onSubmit, values]
  );

  const reset = React.useCallback(() => setValues(initialValues), [initialValues]);

  return { values, setValues, handleChange, handleSubmit, reset };
}

// --- Demo app using the hook in two different forms ---
export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 p-6 flex items-start justify-center">
      <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-xl font-semibold mb-2">Student Login</h2>
          <LoginForm />
        </Card>

        <Card>
          <h2 className="text-xl font-semibold mb-2">Student Registration</h2>
          <RegisterForm />
        </Card>
      </div>
    </div>
  );
}

function Card({ children }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md">
      {children}
    </div>
  );
}

function LoginForm() {
  const initial = { email: "", password: "", remember: false };

  const onSubmit = (values) => {
    // This would be where you'd call your API
    console.log("[LoginForm] submitted:", values);
    alert("Login submitted — check console for values.");
  };

  const { values, handleChange, handleSubmit, reset } = useForm(initial, onSubmit);

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium">Email</label>
        <input
          name="email"
          value={values.email}
          onChange={handleChange}
          type="email"
          required
          className="mt-1 block w-full rounded-lg border px-3 py-2"
          placeholder="you@student.edu"
        />
      </div>

      <div>
        <label className="block text-sm font-medium">Password</label>
        <input
          name="password"
          value={values.password}
          onChange={handleChange}
          type="password"
          required
          className="mt-1 block w-full rounded-lg border px-3 py-2"
          placeholder="••••••••"
        />
      </div>

      <div className="flex items-center gap-3">
        <input
          id="remember"
          name="remember"
          type="checkbox"
          checked={values.remember}
          onChange={handleChange}
        />
        <label htmlFor="remember" className="text-sm">
          Remember me
        </label>
      </div>

      <div className="flex items-center gap-3">
        <button type="submit" className="px-4 py-2 rounded-lg bg-blue-600 text-white">
          Login
        </button>
        <button
          type="button"
          onClick={() => {
            reset();
            console.log("[LoginForm] reset to:", initial);
          }}
          className="px-3 py-2 rounded-lg border"
        >
          Reset
        </button>
      </div>
    </form>
  );
}

function RegisterForm() {
  const initial = { name: "", email: "", password: "", consent: false };

  const onSubmit = (values) => {
    console.log("[RegisterForm] submitted:", values);
    alert("Registration submitted — check console for values.");
  };

  const { values, handleChange, handleSubmit, reset } = useForm(initial, onSubmit);

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium">Full name</label>
        <input
          name="name"
          value={values.name}
          onChange={handleChange}
          type="text"
          required
          className="mt-1 block w-full rounded-lg border px-3 py-2"
          placeholder="First Last"
        />
      </div>

      <div>
        <label className="block text-sm font-medium">Email</label>
        <input
          name="email"
          value={values.email}
          onChange={handleChange}
          type="email"
          required
          className="mt-1 block w-full rounded-lg border px-3 py-2"
          placeholder="you@student.edu"
        />
      </div>

      <div>
        <label className="block text-sm font-medium">Password</label>
        <input
          name="password"
          value={values.password}
          onChange={handleChange}
          type="password"
          required
          className="mt-1 block w-full rounded-lg border px-3 py-2"
          placeholder="Create a password"
        />
      </div>

      <div className="flex items-center gap-3">
        <input
          id="consent"
          name="consent"
          type="checkbox"
          checked={values.consent}
          onChange={handleChange}
        />
        <label htmlFor="consent" className="text-sm">
          I agree to the student policy
        </label>
      </div>

      <div className="flex items-center gap-3">
        <button type="submit" className="px-4 py-2 rounded-lg bg-green-600 text-white">
          Register
        </button>
        <button
          type="button"
          onClick={() => {
            reset();
            console.log("[RegisterForm] reset to:", initial);
          }}
          className="px-3 py-2 rounded-lg border"
        >
          Reset
        </button>
      </div>
    </form>
  );
}
