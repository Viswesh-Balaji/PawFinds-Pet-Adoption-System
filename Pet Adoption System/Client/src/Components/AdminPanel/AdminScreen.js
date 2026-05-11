import React, { useState } from 'react'
import PostingPets from './PostingPets'
import AdoptingRequests from './AdoptingRequests'
import AdoptedHistory from './AdoptedHistory'
import ApprovedRequests from './ApprovedRequests'
import './Admin.css'

const AdminScreen = () => {
  const [screen, setScreen] = useState('postingPet')

  return (
    <div className='admin-screen-container'>
      <div className='admin-screen-left'>
        <div className='admin-sidebar-menu'>
          <h3>Admin Dashboard</h3>
          <p className={screen === 'postingPet' ? 'active-menu' : ''} onClick={() => setScreen('postingPet')}>
            <i className="fa fa-plus-circle"></i> Post Pet Requests
          </p>
          <p className={screen === 'approvedRequests' ? 'active-menu' : ''} onClick={() => setScreen('approvedRequests')}>
            <i className="fa fa-check-circle"></i> Approved Pets
          </p>
          <p className={screen === 'adoptingPet' ? 'active-menu' : ''} onClick={() => setScreen('adoptingPet')}>
            <i className="fa fa-paw"></i> Adoption Requests
          </p>
          <p className={screen === 'adoptedHistory' ? 'active-menu' : ''} onClick={() => setScreen('adoptedHistory')}>
            <i className="fa fa-history"></i> Adopted History
          </p>
        </div>
      </div>
      <div className='admin-screen-right'>
        {screen === 'postingPet' && <PostingPets />}
        {screen === 'approvedRequests' && <ApprovedRequests />}
        {screen === 'adoptingPet' && <AdoptingRequests />}
        {screen === 'adoptedHistory' && <AdoptedHistory />}
      </div>
    </div>
  )
}

export default AdminScreen
