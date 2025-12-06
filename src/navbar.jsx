import { useState } from 'react'
import { Navbar, Nav, Container, Button } from 'react-bootstrap'
import { Heart, MapPin, Search, User } from 'lucide-react'
import 'bootstrap/dist/css/bootstrap.min.css'
export default function Navbars() {
  const [expanded, setExpanded] = useState(false)

  return (
    <Navbar 
      expand="lg" 
      style={{
        background: 'linear-gradient(135deg, #faf8f3 0%, #f5f1eb 100%)',
        borderBottom: '1px solid #e8ddd1',
        padding: '0.75rem 0'
      }}
      sticky="top"
      expanded={expanded}
      onToggle={() => setExpanded(!expanded)}
    >
      <Container>
        {/* Logo */}
        <Navbar.Brand 
          href="#" 
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontWeight: 700,
            textDecoration: 'none'
          }}
        >
          <div style={{
            fontSize: '1.5rem',
            animation: 'float 3s ease-in-out infinite'
          }}>
            ✨
          </div>
          <span style={{
            fontSize: '1.5rem',
            color: '#2c1810',
            fontWeight: 700,
            letterSpacing: '-0.5px'
          }}>
            LuxeStay
          </span>
        </Navbar.Brand>

        {/* Toggle Button */}
        <Navbar.Toggle 
          aria-controls="basic-navbar-nav" 
          style={{
            border: 'none',
            color: '#5c4033'
          }}
        />

        {/* Nav Items */}
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav style={{
            marginLeft: 'auto',
            alignItems: 'center',
            gap: '1rem',
            display: 'flex',
            flexWrap: 'wrap'
          }}>
            {/* Search Bar */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              background: 'white',
              border: '1.5px solid #e0d5c8',
              borderRadius: '24px',
              padding: '0.5rem 1rem',
              minWidth: '280px',
              transition: 'all 0.3s ease'
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = '#c99a6d'
              e.currentTarget.style.boxShadow = '0 2px 12px rgba(201, 154, 109, 0.15)'
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = '#e0d5c8'
              e.currentTarget.style.boxShadow = 'none'
            }}
            >
              <Search size={18} style={{ color: '#a89080', flexShrink: 0 }} />
              <input 
                type="text" 
                placeholder="Search destinations..." 
                style={{
                  border: 'none',
                  outline: 'none',
                  background: 'transparent',
                  fontSize: '0.95rem',
                  width: '100%',
                  color: '#2c1810',
                  fontFamily: 'inherit'
                }}
              />
            </div>

            {/* Navigation Links */}
            <Nav.Link 
              href="#" 
              style={{
                color: '#5c4033',
                fontSize: '0.95rem',
                fontWeight: 500,
                transition: 'all 0.3s ease',
                padding: '0.5rem 0'
              }}
              onMouseEnter={(e) => {
                e.target.style.color = '#c99a6d'
                e.target.style.textDecoration = 'underline'
              }}
              onMouseLeave={(e) => {
                e.target.style.color = '#5c4033'
                e.target.style.textDecoration = 'none'
              }}
            >
              Destinations
            </Nav.Link>

            <Nav.Link 
              href="#" 
              style={{
                color: '#5c4033',
                fontSize: '0.95rem',
                fontWeight: 500,
                transition: 'all 0.3s ease',
                padding: '0.5rem 0'
              }}
              onMouseEnter={(e) => {
                e.target.style.color = '#c99a6d'
                e.target.style.textDecoration = 'underline'
              }}
              onMouseLeave={(e) => {
                e.target.style.color = '#5c4033'
                e.target.style.textDecoration = 'none'
              }}
            >
              Deals
            </Nav.Link>

            <Nav.Link 
              href="#" 
              style={{
                color: '#5c4033',
                fontSize: '0.95rem',
                fontWeight: 500,
                transition: 'all 0.3s ease',
                padding: '0.5rem 0'
              }}
              onMouseEnter={(e) => {
                e.target.style.color = '#c99a6d'
                e.target.style.textDecoration = 'underline'
              }}
              onMouseLeave={(e) => {
                e.target.style.color = '#5c4033'
                e.target.style.textDecoration = 'none'
              }}
            >
              Reviews
            </Nav.Link>

            {/* Wishlist Icon */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              position: 'relative',
              padding: '0.5rem'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.querySelector('svg').style.color = '#c99a6d'
              e.currentTarget.querySelector('svg').style.transform = 'scale(1.1)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.querySelector('svg').style.color = '#5c4033'
              e.currentTarget.querySelector('svg').style.transform = 'scale(1)'
            }}
            >
              <Heart size={20} style={{ color: '#5c4033', transition: 'all 0.3s ease' }} />
              <span style={{
                position: 'absolute',
                top: '-4px',
                right: '-4px',
                background: '#d4845c',
                color: 'white',
                fontSize: '0.7rem',
                fontWeight: 700,
                width: '20px',
                height: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '50%',
                border: '2px solid #faf8f3'
              }}>
                0
              </span>
            </div>

            {/* Account Icon */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              padding: '0.5rem'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.querySelector('svg').style.color = '#c99a6d'
              e.currentTarget.querySelector('svg').style.transform = 'scale(1.1)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.querySelector('svg').style.color = '#5c4033'
              e.currentTarget.querySelector('svg').style.transform = 'scale(1)'
            }}
            >
              <User size={20} style={{ color: '#5c4033', transition: 'all 0.3s ease' }} />
            </div>

            {/* Book Now Button */}
            <Button 
              style={{
                background: 'linear-gradient(135deg, #c99a6d 0%, #b8855f 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '24px',
                padding: '0.6rem 1.5rem',
                fontWeight: 600,
                fontSize: '0.9rem',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 12px rgba(201, 154, 109, 0.3)',
                cursor: 'pointer',
                whiteSpace: 'nowrap'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = 'linear-gradient(135deg, #b8855f 0%, #a67654 100%)'
                e.target.style.transform = 'translateY(-2px)'
                e.target.style.boxShadow = '0 6px 16px rgba(201, 154, 109, 0.4)'
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'linear-gradient(135deg, #c99a6d 0%, #b8855f 100%)'
                e.target.style.transform = 'translateY(0)'
                e.target.style.boxShadow = '0 4px 12px rgba(201, 154, 109, 0.3)'
              }}
              onMouseDown={(e) => {
                e.target.style.transform = 'translateY(0)'
              }}
            >
              Book Now
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-4px);
          }
        }

        @media (max-width: 991px) {
          .navbar-collapse {
            margin-top: 1rem;
          }
        }
      `}</style>
    </Navbar>
  )
}
