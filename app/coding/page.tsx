import type { Metadata } from 'next'
import CodingDashboard from '@/components/CodingDashboard'

export const metadata: Metadata = {
  title: 'Coding Activity | Arses Prasai',
  description: 'Problem-solving activity across LeetCode and CSES.',
}

export default function CodingPage() {
  return <CodingDashboard />
}
