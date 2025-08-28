import { render, screen } from '@testing-library/react'
import Navigation from '@/components/navigation'

// Mock Next.js Image component
jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: any) => <img {...props} />,
}))

// Mock Framer Motion
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  },
  AnimatePresence: ({ children }: any) => children,
}))

describe('Navigation', () => {
  it('renders navigation with logo and company name', () => {
    render(<Navigation />)
    
    expect(screen.getByText('Agile Insurance Brokers')).toBeInTheDocument()
    expect(screen.getByAltText('Agile Insurance Brokers Logo')).toBeInTheDocument()
  })

  it('renders navigation menu items', () => {
    render(<Navigation />)
    
    expect(screen.getByText('Home')).toBeInTheDocument()
    expect(screen.getByText('About Us')).toBeInTheDocument()
    expect(screen.getByText('Our Partners & Clients')).toBeInTheDocument()
    expect(screen.getByText('Contact Us')).toBeInTheDocument()
  })

  it('displays contact information', () => {
    render(<Navigation />)
    
    expect(screen.getByText('+233 XX XXX XXXX')).toBeInTheDocument()
    expect(screen.getByText('info@agileinsurancebrokers.com')).toBeInTheDocument()
  })
})
