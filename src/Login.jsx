import { ErrorMessage, Field, Form, Formik } from "formik";
import { useEffect } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";
export default function Login() {
  const navigate = useNavigate();
  const handleSubmit = (values) => {
    let varfication = true;
    if (varfication) {
      toast.success("Login Success");
      navigate("/insta");
      if (values.rememberMe === true) {
        localStorage.setItem("hasLogged", true);
      } else {
        sessionStorage.setItem("hasLogged", true);
      }
    } else {
      toast.error("Invalid username or password");
    }
  };
  const loginSchema = Yup.object({
    userEmail: Yup.string().email().required(),
    userPassword: Yup.string().min(4).required(),
    rememberMe: Yup.boolean().required(),
  });
  useEffect(() => {
    let hasLogged =
      localStorage.getItem("hasLogged") || sessionStorage.getItem("hasLogged");
    if (hasLogged) {
      navigate("/insta");
    }
  }, []);
  return (
    <div className="h-dvh w-full flex justify-center items-center">
      <Formik
        initialValues={{ userEmail: "", userPassword: "", rememberMe: false }}
        onSubmit={handleSubmit}
        validationSchema={loginSchema}
      >
        <Form className="bg-gray-800 w-[500px] rounded p-4 flex flex-col gap-4">
          <h1 className="text-center text-2xl font-medium">Login</h1>
          <Field
            name="userEmail"
            type="text"
            className="input w-full"
            placeholder="Enter your email"
          />
          <ErrorMessage
            name="userEmail"
            component={"p"}
            className="text-red-500"
          />
          <Field
            name="userPassword"
            type="password"
            className="input w-full"
            placeholder="Enter your password"
          />
          <ErrorMessage
            name="userPassword"
            component={"p"}
            className="text-red-500"
          />
          <label>
            <Field
              name="rememberMe"
              type="checkbox"
              className="checkbox checkbox-primary"
              placeholder="Enter your password"
            />{" "}
            Remember me
          </label>
          <button type="submit" className="btn btn-primary">
            Submit
          </button>
        </Form>
      </Formik>
    </div>
  );
}
