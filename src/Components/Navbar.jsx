import React, { use } from 'react';
import { NavLink } from 'react-router';
import { AuthContext } from '../Contexts/AuthContext/AuthContext';
import { toast } from 'react-toastify';

const Navbar = () => {

  const {user,signOutUser}= use(AuthContext);

  const handleSignOut=()=>{
    signOutUser()
    .then(result=> {
      console.log(result.user)
      toast.warning("user signOut")      
    })
    .catch(e=>{
      console.log(e.message)    
    })
  }

    return (
        <nav className="nav navbar bg-base-100 shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <NavLink to="/">Home</NavLink>
        <NavLink className="btn" to='login'>Login</NavLink>
        <NavLink className="btn" to='register'>Registration</NavLink>
      </ul>
    </div>
    <NavLink>Authenticate uSer</NavLink>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1 space-x-2.5">
        <NavLink to="/">Home</NavLink>
        <NavLink to='login'>Login</NavLink>
        <NavLink to='register'>Registration</NavLink>
        <NavLink to='dashboard'>Dashboard</NavLink>

        {
          user && <>
           <NavLink to='aboutUs'>About Us</NavLink>
           <NavLink to='blogs'>Blogs</NavLink>
          </>
        }
    </ul>
  </div>
  <div className="navbar-end space-x-3">
  {user?<button onClick={handleSignOut} className='btn'>Sign out</button>:<NavLink className="btn" to='login'>Login</NavLink>}
  </div>
</nav>
    );
};

export default Navbar;