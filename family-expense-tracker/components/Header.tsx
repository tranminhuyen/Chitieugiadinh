
import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Member } from '../types';
import { ChevronDownIcon, UserGroupIcon } from './icons';

interface HeaderProps {
    onManageMembers: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onManageMembers }) => {
  const { members, currentMember, setCurrentMember } = useData();
  const [isOpen, setIsOpen] = useState(false);

  const handleSelectMember = (member: Member) => {
    setCurrentMember(member);
    setIsOpen(false);
  };

  const handleManageMembersClick = () => {
    onManageMembers();
    setIsOpen(false);
  }

  return (
    <header className="bg-white shadow-sm sticky top-0 z-20">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="text-xl md:text-2xl font-bold text-primary">
          Quản lý chi tiêu gia đình
        </h1>
        <div className="relative">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <div className={`w-8 h-8 rounded-full ${currentMember.avatarColor} flex items-center justify-center text-white font-bold`}>
              {currentMember.name.charAt(0)}
            </div>
            <span className="hidden sm:inline font-medium text-text-primary">{currentMember.name}</span>
            <ChevronDownIcon className="w-5 h-5 text-text-secondary" />
          </button>
          {isOpen && (
            <div 
                className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl z-30 py-1"
                onMouseLeave={() => setIsOpen(false)}
            >
              {members.map(member => (
                <div
                  key={member.id}
                  onClick={() => handleSelectMember(member)}
                  className="flex items-center space-x-3 px-4 py-2 hover:bg-gray-100 cursor-pointer"
                >
                  <div className={`w-8 h-8 rounded-full ${member.avatarColor} flex items-center justify-center text-white font-bold text-sm`}>
                    {member.name.charAt(0)}
                  </div>
                  <span className="text-text-primary">{member.name}</span>
                </div>
              ))}
              <div className="border-t my-1 border-gray-100"></div>
              <div 
                onClick={handleManageMembersClick}
                className="flex items-center space-x-3 px-4 py-2 hover:bg-gray-100 cursor-pointer text-text-secondary"
              >
                  <UserGroupIcon className="w-6 h-6" />
                  <span>Quản lý thành viên</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};