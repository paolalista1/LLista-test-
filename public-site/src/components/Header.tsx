
import React from 'react'
import { Search, Instagram, MessageCircle } from 'lucide-react'

const Header = () => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-display font-bold text-gray-900">
              Dress Collection
            </h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <a 
              href="#" 
              className="text-gray-600 hover:text-primary-600 transition-colors"
              title="Follow us on Instagram"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a 
              href="#" 
              className="btn-primary"
              title="Contact us for rentals"
            >
              <MessageCircle className="h-4 w-4 mr-2" />
              Request Dress
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
