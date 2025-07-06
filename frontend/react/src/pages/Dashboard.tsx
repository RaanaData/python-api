import React, { useState, useEffect } from "react";
import AddNewBottle from '../components/BottleForm/BottleForm'
import "./Dashboard.scss";
import { useDispatch } from "react-redux";
import { resetBottleState } from "../slices/bottleSlice";


const Dashboard = () => {
    const dispatch = useDispatch();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoggedIn, setIsloggedIn] = useState(false);

    useEffect(() => {
        const storeUser = localStorage.getItem('user_id')
        if (storeUser) {
            setEmail(storeUser)
            setIsloggedIn(true)
        }
    }, [])

    const onLogIn = (e: React.FormEvent) => {
        e.preventDefault();
        console.log(e)
        localStorage.setItem('user_id', email)
        setIsloggedIn(true)
    }

    const onLogOut = () => {
        localStorage.removeItem('user_id')
        dispatch(resetBottleState())
        setEmail('')
        setPassword('')
        setIsloggedIn(false)
    }

    return (
           <div className="dashboard">
      <header className="dashboard__header">
        <h1 className="dashboard__title">Bottle Return System</h1>
        <br />
        {isLoggedIn && (
          <div className="dashboard__user">
            <span className="dashboard__email">{email}</span>
            <button className="dashboard__logout" onClick={onLogOut}>Logout</button>
          </div>
        )}
      </header>

      {!isLoggedIn ? (
        <form className="dashboard__form" onSubmit={onLogIn}>
          <h2 className="dashboard__form-title">Login</h2>
          <div className="dashboard__form-field">
            <label className="dashboard__form-label">Email</label>
            <input
              type="email"
              className="dashboard__form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="dashboard__form-field">
            <label className="dashboard__form-label">Password</label>
            <input
              type="password"
              className="dashboard__form-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button className="dashboard__form-button" type="submit">Login</button>
        </form>
            ) : (
      
                <AddNewBottle></AddNewBottle> 
                
        
      )}
    </div>
    )

}

export default Dashboard;