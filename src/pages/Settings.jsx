import { useTheme } from '../utils/theme.jsx'

export default function Settings() {
  const { theme, setTheme } = useTheme()

  function toggleTheme() {
    setTheme(theme === 'light' ? 'dark' : 'light')
  }

  return (
    <div className="container">
      <div className="pageHeader">
        <div>
          <h1 className="pageTitle">Settings</h1>
          <p className="pageSubtitle">
            Personalise the planner. .
          </p>
        </div>
      </div>

      <div className="card">
        <div className="cardBody">
          <h2 className="pageTitle" style={{ fontSize: 16, margin: 0 }}>
            Theme
          </h2>
     
          <div style={{ height: 10 }} />
          <div className="btnRow">
            <button className="btn btnPrimary" type="button" onClick={toggleTheme}>
              Use {theme === 'light' ? 'dark' : 'light'} theme
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}


