import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { UsersProvider } from './contexts/UsersContext'
import { BlogsProvider } from './contexts/BlogsContext.jsx'
import { UserContextProvider } from './contexts/UserContext.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <UserContextProvider>
        <UsersProvider>
          <BlogsProvider>
            <App />
          </BlogsProvider>
        </UsersProvider>
      </UserContextProvider>
    </BrowserRouter>
  </React.StrictMode>
)
