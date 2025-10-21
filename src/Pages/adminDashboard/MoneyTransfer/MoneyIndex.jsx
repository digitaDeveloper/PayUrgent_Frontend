import React from 'react'
import Withdrawal from '../Aeps/Withdrawal'
import InstantPayTransfer from './InstantPayTransfer'
import { Container, Row } from 'reactstrap'
import RecentTransection from '../../../Components/BasicTable/RecentTransection'

const MoneyIndex = ({onboardingData}) => {
  return (
    <div>
      <InstantPayTransfer outletId={onboardingData} />
      <Container fluid className="mt-3">
    
    </Container>
    </div>
  )
}

export default MoneyIndex