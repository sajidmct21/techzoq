import { Field, Formik, Form, ErrorMessage } from "formik";
import React from "react";
import * as Yup from "yup";

function UserForm() {
  const validationSchema = Yup.object({
    username: Yup.string().required("Username is required"),
    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
    country: Yup.string().required("Country is required"),
    gender: Yup.string().required("Gender is required"),
    hobbies: Yup.array()
      .of(Yup.string())
      .min(1, "At least one hobby is required"),
  });

  return (
    <div>
      <h1>Form</h1>
      <Formik
        initialValues={{
          username: "",
          email: "",
          password: "",
          country: "",
          gender: "",
          hobbies: [],
        }}
        onSubmit={(values) => {
          console.log(values);
        }}
        validationSchema={validationSchema}
      >
        <Form>
          <div>
            <label htmlFor="username">Username</label>
            <Field id="username" type="text" name="username" />
            <div className="errorMessage">
              <ErrorMessage name="username" component="span" />
            </div>
          </div>
          <div>
            <label htmlFor="email">Email</label>
            <Field id="email" type="email" name="email" />
            <div>
              <ErrorMessage name="email" component="span" />
            </div>
          </div>
          <div>
            <label htmlFor="password">Password</label>
            <Field id="password" type="password" name="password" />
            <ErrorMessage name="password" component="span" />
          </div>
          <div>
            <label htmlFor="country">Country</label>

            <Field as="select" id="country" name="country">
              <option value="">Select a country</option>
              <option value="USA">USA</option>
              <option value="Canada">Canada</option>
              <option value="UK">UK</option>
              {/* Add more options as needed */}
            </Field>
            <div>
              <ErrorMessage name="country" component="span" />
            </div>
          </div>
          <div>
            <label htmlFor="gender">Gender</label>
            <div>
              <Field type="radio" id="male" name="gender" value="male" />
              <label htmlFor="male">Male</label>
            </div>
            <div>
              <Field type="radio" id="female" name="gender" value="female" />
              <label htmlFor="female">Female</label>
            </div>
            <div>
              <ErrorMessage name="gender" component="span" />
            </div>
          </div>
          <div>
            <label htmlFor="hobbies">Hobbies</label>
            <div>
              <Field
                type="checkbox"
                id="reading"
                name="hobbies"
                value="reading"
              />
              <label htmlFor="reading">Reading</label>
            </div>
            <div>
              <Field
                type="checkbox"
                id="sports"
                name="hobbies"
                value="sports"
              />
              <label htmlFor="sports">Sports</label>
            </div>
            <div>
              <Field type="checkbox" id="music" name="hobbies" value="music" />
              <label htmlFor="music">Music</label>
            </div>
            <div>
              <Field
                type="checkbox"
                id="gaming"
                name="hobbies"
                value="gaming"
              />
              <label htmlFor="gaming">Gaming</label>
            </div>
            <div>
              <ErrorMessage name="hobbies" component="span" />
            </div>
          </div>
          <div>
            <button type="submit">Submit</button>
          </div>
        </Form>
      </Formik>
    </div>
  );
}

export default UserForm;
