import { use } from "react";
import { NavLink } from "react-router";
import { AuthContext } from "../Contexts/AuthContext/AuthContext";
import { toast,ToastContainer } from "react-toastify";

const Register = () => {

    const {createUser}= use(AuthContext);
    // console.log(userInfo);

  const handleRegister = (e) => {
    e.preventDefault();
    const email= e.target.email.value;
    const password= e.target.password.value;
    // console.log('user data',{email,password});
    createUser(email,password)
    .then(result=> {
        console.log(result.user)
        toast.success("Account Added Successfully")
    }
    )
    .catch(e=>{
        toast.error(e.message)
    })
  };

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="text-center lg:text-left">
          <h1 className="text-5xl font-bold">Register Now!</h1>
        </div>
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <form onSubmit={handleRegister}>
              <fieldset className="fieldset">
                <label className="label">Email</label>
                <input type="email" 
                name="email" 
                className="input" 
                placeholder="Email" />
                <label className="label">Password</label>
                <input
                  type="password"
                  name="password"
                  className="input"
                  placeholder="Password"
                />
                <button className="btn btn-neutral mt-4">Register</button>
              </fieldset>
            </form>
            <div>
              Already have an account. Login here{" "}
              <NavLink className="btn" to="/login">
                Login
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
