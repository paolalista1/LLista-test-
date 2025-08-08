
import React from 'react'
import { Heart, ShoppingBag, Home, Eye, MessageCircle } from 'lucide-react'
import { formatPrice, getAvailabilityTypes, getDressStatus, type Dress } from '@/lib/utils'

interface DressCardProps {
  dress: Dress
}

const DressCard: React.FC<DressCardProps> = ({ dress }) => {
  const availabilityTypes = getAvailabilityTypes(dress)
  const status = getDressStatus(dress)
  const isUnavailable = dress.is_sold || !dress.availability_status

  const handleRequestDress = () => {
    // This would open Instagram DM or a contact form
    const message = `Hi! I'm interested in dress #${dress.name}. Can you help me with rental/purchase details?`
    const instagramUrl = `https://instagram.com/direct/new/`
    window.open(instagramUrl, '_blank')
  }

  return (
    <div className={`card overflow-hidden group ${isUnavailable ? 'opacity-75' : ''}`}>
      {/* Placeholder for dress image */}
      <div className="aspect-[3/4] bg-gradient-to-br from-gray-100 to-gray-200 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-4xl font-display font-bold text-gray-400 mb-2">
              #{dress.name}
            </div>
            <div className="text-gray-500 text-sm">
              {dress.size && `Size ${dress.size}`}
            </div>
          </div>
        </div>
        
        {/* Status overlay */}
        {isUnavailable && (
          <div className="absolute top-4 left-4">
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
              dress.is_sold 
                ? 'bg-gray-100 text-gray-700' 
                : 'bg-orange-100 text-orange-700'
            }`}>
              {status.label}
            </span>
          </div>
        )}

        {/* Availability badges */}
        <div className="absolute top-4 right-4 flex flex-col gap-1">
          {availabilityTypes.map(type => (
            <span 
              key={type}
              className="px-2 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium text-gray-700 flex items-center gap-1"
            >
              {type === 'Rent' && <Home className="h-3 w-3" />}
              {type === 'Sale' && <ShoppingBag className="h-3 w-3" />}
              {type === 'Try-On' && <Eye className="h-3 w-3" />}
              {type}
            </span>
          ))}
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-200" />
      </div>

      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className={`font-display font-semibold text-lg ${isUnavailable ? 'line-through text-gray-500' : 'text-gray-900'}`}>
            Dress #{dress.name}
          </h3>
          <span className={`text-lg font-bold ${isUnavailable ? 'line-through text-gray-500' : 'text-gray-900'}`}>
            {formatPrice(dress.price)}
          </span>
        </div>

        {dress.description && (
          <p className={`text-sm mb-3 line-clamp-2 ${isUnavailable ? 'line-through text-gray-500' : 'text-gray-600'}`}>
            {dress.description}
          </p>
        )}

        <div className="flex items-center justify-between">
          <div>
            <span className={`text-xs font-medium ${status.color}`}>
              {status.label}
            </span>
            <div className={`text-xs ${isUnavailable ? 'line-through text-gray-400' : 'text-gray-500'}`}>
              by {dress.owner_name}
            </div>
          </div>

          {!isUnavailable && (
            <button
              onClick={handleRequestDress}
              className="btn-primary text-sm"
            >
              <MessageCircle className="h-3 w-3 mr-1" />
              Request
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default DressCard
