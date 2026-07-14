import React, { useRef } from 'react'
import { User, Mail, Phone, MapPin, BriefcaseBusiness, Camera, X } from 'lucide-react'
import SpeechToText from './SpeechToText'

const PersonalInfoForm = ({ data = {}, onChange, removeBackground, setRemoveBackground }) => {
  const fileInputRef = useRef(null)

  const handleChange = (field, value) => {
    const updated = { ...data, [field]: value }
    onChange?.(updated)
  }

  const handleImageChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      handleChange('profile_image', reader.result) // data URL
    }
    reader.readAsDataURL(file)
  }

  const triggerFile = () => fileInputRef.current?.click()
  const removeImage = () => handleChange('profile_image', '')

  const handleSpeechResult = (field) => (text, isFinal) => {
    handleChange(field, text)
  }

  const fields = [
    { Key: 'full_name', label: 'Full Name', icon: User, type: 'text', required: true },
    { Key: 'email', label: 'Email Address', icon: Mail, type: 'email', required: true },
    { Key: 'phone', label: 'Phone Number', icon: Phone, type: 'tel' },
    { Key: "location", label: "Location", icon: MapPin, type: "text" },
    { Key: "profession", label: "Profession", icon: BriefcaseBusiness, type: "text" },
  ]

  return (
    <div className="space-y-4">
      <div>
        <h3 className='text-lg font-semibold text-gray-900'>Personal Information</h3>
        <p className='text-sm text-gray-600'>Let's start with the personal information</p>
      </div>

      {/* Profile image section */}
      <div className="flex items-center gap-4">
        <div className="relative">
          {data.profile_image ? (
            <img src={data.profile_image} alt="Profile" className="w-28 h-28 rounded-full object-cover border" />
          ) : (
            <div className="w-28 h-28 rounded-full bg-gray-100 border flex items-center justify-center">
              <User size={36} className="text-gray-400" />
            </div>
          )}

          <div className="absolute bottom-0 right-0 flex gap-2">
            <button
              type="button"
              onClick={triggerFile}
              className="p-2 bg-white rounded-full shadow text-gray-700 hover:bg-gray-50"
              title="Upload profile image"
              aria-label="Upload profile image"
            >
              <Camera size={14} />
            </button>
            {data.profile_image && (
              <button
                type="button"
                onClick={removeImage}
                className="p-2 bg-white rounded-full shadow text-gray-700 hover:bg-gray-50"
                title="Remove profile image"
                aria-label="Remove profile image"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        <div className="flex-1">
          <p className="text-sm text-gray-600">Add a profile photo to personalize your resume.</p>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleImageChange}
          />
        </div>
      </div>

      {/* Form fields */}
      <div className="grid gap-3">
        {fields.map((field) => {
          const Icon = field.icon
          const value = data[field.Key] || ''
          return (
            <div key={field.Key} className="flex items-center gap-3">
              <div className="p-2 bg-gray-100 rounded-md">
                <Icon size={16} />
              </div>
              <div className="flex-1 relative">
                <label className="block text-xs text-gray-500 mb-1">{field.label}</label>
                <input
                  type={field.type}
                  value={value}
                  onChange={(e) => handleChange(field.Key, e.target.value)}
                  className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
                <div className="absolute right-1 top-7 flex items-center gap-1">
                  <SpeechToText
                    onResult={handleSpeechResult(field.Key)}
                    className="ml-2"
                    ariaLabel={`Start dictation for ${field.label}`}
                  />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="flex items-center gap-3 mt-3">
        <label className="inline-flex items-center gap-2">
          <input type="checkbox" checked={removeBackground} onChange={() => setRemoveBackground?.(prev => !prev)} />
          <span className="text-sm text-gray-600">Remove background from profile image</span>
        </label>
      </div>
    </div>
  )
}

export default PersonalInfoForm