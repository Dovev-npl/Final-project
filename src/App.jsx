import './App.css'
import Header from './components/Header.jsx'
import TeamSection from './components/TeamSection.jsx'
import Footer from './components/Footer.jsx'

import logo from './assets/images/logo-no-background.png'
import diwashPhoto from './assets/images/diwash.jpg'
import nirdeshPhoto from './assets/images/nirdesh.jpg'
import ashishPhoto from './assets/images/Aashish.jpg'

const teamMembers = [
  {
    id: 1,
    name: 'Diwash Bhandari',
    role: 'Developer Head',
    image: diwashPhoto,
    alt: 'Portrait of Diwash Bhandari',
  },
  {
    id: 2,
    name: 'Nirdesh Pokharel',
    role: 'Cloud Integration Specialist',
    image: nirdeshPhoto,
    alt: 'Portrait of Nirdesh Pokharel',
  },
  {
    id: 3,
    name: 'Ashish Thapa',
    role: 'Software Architect',
    image: ashishPhoto,
    alt: 'Portrait of Ashish Thapa',
  },
]

function App() {
  return (
    <div className="app-shell">
      <Header
        logo={logo}
        title="Welcome to Code Guardians"
        subtitle='"Securing Tomorrow, One Line at a Time."'
      />
      <main>
        <TeamSection members={teamMembers} />
      </main>
      <Footer />
    </div>
  )
}

export default App
