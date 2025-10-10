// components/Messages.jsx
import React, { useState, useEffect, useRef } from 'react'

// Import your local images
import img1 from '../assets/images/img1.avif'
import img2 from '../assets/images/img2.avif'
import img3 from '../assets/images/img3.avif'
import img4 from '../assets/images/img4.avif'

const SendIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m22 2-7 20-4-9-9-4Z"/>
    <path d="M22 2 11 13"/>
  </svg>
)

const PhoneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
)

const InfoIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <path d="M12 16v-4"/>
    <path d="M12 8h.01"/>
  </svg>
)

const MessageCircleIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>
  </svg>
)

const Messages = () => {
  // Mock data with local profile photos
  const initialContacts = [
    {
      id: 1,
      name: 'Raja Kumari',
      lastMessage: 'I need to transfer ₹5,000',
      timestamp: '10:30 AM',
      unread: 2,
      profilePhoto: img1,
      type: 'credit-to-cash'
    },
    {
      id: 2,
      name: 'Priyadharshan',
      lastMessage: 'UPI payment received',
      timestamp: 'Yesterday',
      unread: 0,
      profilePhoto: img2,
      type: 'upi-to-cash'
    },
    {
      id: 3,
      name: 'Ajith Kumar',
      lastMessage: 'Can we discuss the credit terms?',
      timestamp: '12/15/2023',
      unread: 1,
      profilePhoto: img3,
      type: 'cash-to-credit'
    },
    {
      id: 4,
      name: 'Nivetha Harshath',
      lastMessage: 'Let me know the bank details',
      timestamp: '12/14/2023',
      unread: 0,
      profilePhoto: img4,
      type: 'credit-to-cash'
    }
  ]

  const initialMessages = {
    1: [
      { id: 1, text: 'Hi, I need to transfer ₹5,000', sender: 'them', timestamp: '10:25 AM', type: 'credit-to-cash' },
      { id: 2, text: 'Sure, what are the terms?', sender: 'me', timestamp: '10:28 AM' },
      { id: 3, text: '7 days credit, 2% interest', sender: 'them', timestamp: '10:30 AM' }
    ],
    2: [
      { id: 1, text: 'UPI payment of ₹10,000 received', sender: 'them', timestamp: 'Yesterday', type: 'upi-to-cash' },
      { id: 2, text: 'Confirmed. Transaction completed.', sender: 'me', timestamp: 'Yesterday' }
    ],
    3: [
      { id: 1, text: 'Can we discuss the credit terms?', sender: 'them', timestamp: '12/15/2023', type: 'cash-to-credit' }
    ],
    4: [
      { id: 1, text: 'Let me know the bank details for transfer', sender: 'them', timestamp: '12/14/2023', type: 'credit-to-cash' },
      { id: 2, text: 'I will share the details shortly', sender: 'me', timestamp: '12/14/2023' }
    ]
  }

  // State
  const [contacts, setContacts] = useState(initialContacts)
  const [selectedContact, setSelectedContact] = useState(null)
  const [messages, setMessages] = useState(initialMessages)
  const [newMessage, setNewMessage] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const messagesEndRef = useRef(null)

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, selectedContact])

  const handleContactSelect = (contact) => {
    setSelectedContact(contact)
    // Mark messages as read
    setContacts(prev => prev.map(c => 
      c.id === contact.id ? { ...c, unread: 0 } : c
    ))
  }

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedContact) return

    const message = {
      id: Date.now(),
      text: newMessage,
      sender: 'me',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }

    setMessages(prev => ({
      ...prev,
      [selectedContact.id]: [...(prev[selectedContact.id] || []), message]
    }))

    setNewMessage('')
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    contact.lastMessage.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getTransactionBadge = (type) => {
    const types = {
      'credit-to-cash': { label: 'Credit → Cash', color: 'bg-blue-100 text-blue-800' },
      'cash-to-credit': { label: 'Cash → Credit', color: 'bg-green-100 text-green-800' },
      'upi-to-cash': { label: 'UPI → Cash', color: 'bg-purple-100 text-purple-800' }
    }
    const badge = types[type]
    return badge ? (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${badge.color}`}>
        {badge.label}
      </span>
    ) : null
  }

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-1/3 border-r border-gray-300 bg-white flex flex-col">
        <div className="p-4 border-b border-gray-300">
          <h1 className="text-2xl font-bold text-gray-800">Messages</h1>
        </div>

        {/* Search Bar - No icon */}
        <div className="p-4 border-b border-gray-300">
          <input
            type="text"
            placeholder="Search messages..."
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Contacts List */}
        <div className="flex-1 overflow-y-auto">
          {filteredContacts.map(contact => (
            <div
              key={contact.id}
              className={`flex items-center p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors ${
                selectedContact?.id === contact.id ? 'bg-blue-50 border-blue-200' : ''
              }`}
              onClick={() => handleContactSelect(contact)}
            >
              <div className="flex-shrink-0">
                <img
                  src={contact.profilePhoto}
                  alt={contact.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-gray-200"
                />
              </div>
              <div className="ml-3 flex-1 min-w-0">
                <div className="flex justify-between items-start">
                  <h3 className="font-semibold text-gray-900 truncate">{contact.name}</h3>
                  <span className="text-xs text-gray-500 whitespace-nowrap ml-2">{contact.timestamp}</span>
                </div>
                <div className="flex items-center justify-between mt-1">
                  <p className="text-sm text-gray-600 truncate flex-1">
                    {contact.lastMessage}
                  </p>
                  {contact.unread > 0 && (
                    <span className="ml-2 bg-green-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center flex-shrink-0">
                      {contact.unread}
                    </span>
                  )}
                </div>
                <div className="mt-2">
                  {getTransactionBadge(contact.type)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {selectedContact ? (
          <>
            {/* Chat Header */}
            <div className="bg-white border-b border-gray-300 px-6 py-4 flex justify-between items-center">
              <div className="flex items-center">
                <img
                  src={selectedContact.profilePhoto}
                  alt={selectedContact.name}
                  className="w-10 h-10 rounded-full object-cover border-2 border-gray-200"
                />
                <div className="ml-4">
                  <h2 className="font-semibold text-gray-900">{selectedContact.name}</h2>
                  <p className="text-sm text-gray-600">Online</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <button className="text-gray-600 hover:text-blue-600 transition-colors p-2 rounded-full hover:bg-gray-100">
                  <PhoneIcon />
                </button>
                <button className="text-gray-600 hover:text-blue-600 transition-colors p-2 rounded-full hover:bg-gray-100">
                  <InfoIcon />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto bg-gray-50 p-6">
              <div className="max-w-3xl mx-auto space-y-4">
                {messages[selectedContact.id]?.map(message => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                        message.sender === 'me'
                          ? 'bg-blue-500 text-white rounded-br-none'
                          : 'bg-white text-gray-800 rounded-bl-none shadow-sm border border-gray-200'
                      }`}
                    >
                      {message.type && (
                        <div className="mb-2">
                          {getTransactionBadge(message.type)}
                        </div>
                      )}
                      <p className="text-sm">{message.text}</p>
                      <p className={`text-xs mt-1 ${
                        message.sender === 'me' ? 'text-blue-100' : 'text-gray-500'
                      }`}>
                        {message.timestamp}
                      </p>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>
            </div>

            {/* Message Input - No smile icon */}
            <div className="bg-white border-t border-gray-300 p-4">
              <div className="max-w-3xl mx-auto flex items-center space-x-4">
                <div className="flex-1">
                  <textarea
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type a message..."
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    rows="1"
                  />
                </div>
                <button
                  onClick={handleSendMessage}
                  disabled={!newMessage.trim()}
                  className="bg-blue-500 text-white p-3 rounded-full hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
                >
                  <SendIcon />
                </button>
              </div>
            </div>
          </>
        ) : (
          // Empty State
          <div className="flex-1 flex items-center justify-center bg-gray-50">
            <div className="text-center">
              <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircleIcon />
              </div>
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                Your Messages
              </h3>
              <p className="text-gray-500">
                Select a conversation to start chatting
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Messages