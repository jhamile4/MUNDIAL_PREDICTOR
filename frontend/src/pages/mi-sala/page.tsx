import Navbar from '../../components/feature/Navbar'
import Footer from '../../components/feature/Footer'
import SalaHeader from './components/SalaHeader'
import MemberRanking from './components/MemberRanking'
import SalaChat from './components/SalaChat'
import ChallengeSystem from './components/ChallengeSystem'
import { salaMembers } from '../../mocks/sala-members'

export default function MiSala() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#0A0A0A] pt-24 pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          <SalaHeader
            name="Los Cracks del Barrio"
            code="CRACK26"
            members={5}
            maxMembers={10}
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <MemberRanking members={salaMembers} />
            <SalaChat />
          </div>

          <ChallengeSystem members={salaMembers} />
        </div>
      </main>
      <Footer />
    </>
  )
}