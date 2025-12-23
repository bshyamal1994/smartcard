import React from 'react'

function Login() {

    const
  return (
    <div>
        <div>
            <h2>Login</h2>
            <form onSubmit={handalLogin}>
                <p>User name:  <input type='text' />  </p>
                <p>Password:  <input type='password' />  </p>
                <p>
                    <button>Login</button>
                </p>
            </form>
        </div>
    </div>
  )
}

export default Login