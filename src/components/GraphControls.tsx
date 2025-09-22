'use client';

import React, { useState, useEffect, useRef } from 'react';
import { RefreshCw, Calendar, LayoutDashboard, ChevronDown } from 'lucide-react';

interface GraphControlsProps {
  dashboardId: string;
  onDashboardChange: (id: string) => void;
  startDate: string;
  endDate: string;
  onDateChange: (start: string, end: string) => void;
  onRefresh: () => void;
  isLoading: boolean;
}

export default function GraphControls({
  dashboardId,
  onDashboardChange,
  startDate,
  endDate,
  onDateChange,
  onRefresh,
  isLoading,
}: GraphControlsProps) {
  const [showDatePresets, setShowDatePresets] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDatePresets(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleStartDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onDateChange(e.target.value, endDate);
  };

  const handleEndDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onDateChange(startDate, e.target.value);
  };

  const dashboards = [
    { id: 'dashboard-1', name: 'Dashboard 1', description: 'Sales Analytics' },
    { id: 'dashboard-2', name: 'Dashboard 2', description: 'Marketing Performance' },
    { id: 'dashboard-3', name: 'Dashboard 3', description: 'Customer Analytics' },
  ];

  const datePresets = [
    {
      label: 'Last 7 days',
      getDates: () => {
        const end = new Date();
        const start = new Date();
        start.setDate(start.getDate() - 7);
        return {
          start: start.toISOString().split('T')[0],
          end: end.toISOString().split('T')[0]
        };
      }
    },
    {
      label: 'Last 30 days',
      getDates: () => {
        const end = new Date();
        const start = new Date();
        start.setDate(start.getDate() - 30);
        return {
          start: start.toISOString().split('T')[0],
          end: end.toISOString().split('T')[0]
        };
      }
    },
    {
      label: 'Last 90 days',
      getDates: () => {
        const end = new Date();
        const start = new Date();
        start.setDate(start.getDate() - 90);
        return {
          start: start.toISOString().split('T')[0],
          end: end.toISOString().split('T')[0]
        };
      }
    },
    {
      label: 'This year',
      getDates: () => {
        const year = new Date().getFullYear();
        return {
          start: `${year}-01-01`,
          end: `${year}-12-31`
        };
      }
    },
    {
      label: 'Last year',
      getDates: () => {
        const year = new Date().getFullYear() - 1;
        return {
          start: `${year}-01-01`,
          end: `${year}-12-31`
        };
      }
    },
    {
      label: 'All time',
      getDates: () => {
        return {
          start: '2020-01-01',
          end: new Date().toISOString().split('T')[0]
        };
      }
    }
  ];

  const handlePresetSelect = (preset: typeof datePresets[0]) => {
    const dates = preset.getDates();
    onDateChange(dates.start, dates.end);
    setShowDatePresets(false);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        {/* Left Section - Dashboard Selector */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <LayoutDashboard className="w-4 h-4 text-indigo-600" />
            <span className="text-sm font-medium text-gray-700">Dashboard</span>
          </div>
          <div className="flex rounded-md shadow-sm border border-gray-200 overflow-hidden">
            {dashboards.map((dashboard, index) => (
              <button
                key={dashboard.id}
                type="button"
                onClick={() => onDashboardChange(dashboard.id)}
                className={`relative inline-flex items-center px-3 py-1.5 text-sm font-medium transition-all duration-200 ${
                  index > 0 ? 'border-l border-gray-200' : ''
                } ${
                  dashboardId === dashboard.id
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                <span className="hidden sm:inline">{dashboard.name}</span>
                <span className="sm:hidden">{dashboard.name.split(' ')[1]}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Center Section - Date Filters */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-indigo-600" />
            <span className="text-sm font-medium text-gray-700">Date Range</span>
          </div>
          
          {/* Date Presets */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setShowDatePresets(!showDatePresets)}
              className="inline-flex items-center px-3 py-1.5 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            >
              <Calendar className="w-4 h-4 mr-1.5" />
              Quick Select
              <ChevronDown className={`ml-1.5 h-4 w-4 transition-transform duration-200 ${showDatePresets ? 'rotate-180' : ''}`} />
            </button>
            
            {showDatePresets && (
              <div className="absolute z-30 mt-1 w-44 bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 border border-gray-200">
                <div className="py-1">
                  <div className="px-3 py-1.5 text-xs font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-100">
                    Presets
                  </div>
                  {datePresets.map((preset, index) => (
                    <button
                      key={index}
                      onClick={() => handlePresetSelect(preset)}
                      className="block w-full text-left px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-colors duration-150"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Custom Date Range */}
          <div className="flex items-center space-x-2 bg-gray-50 rounded-md p-2 border border-gray-200">
            <input
              type="date"
              id="startDate"
              value={startDate}
              onChange={handleStartDateChange}
              className="block w-32 rounded border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 text-sm bg-white text-gray-900 px-2 py-1"
            />
            <span className="text-gray-400 text-sm">to</span>
            <input
              type="date"
              id="endDate"
              value={endDate}
              onChange={handleEndDateChange}
              className="block w-32 rounded border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 text-sm bg-white text-gray-900 px-2 py-1"
            />
          </div>
        </div>

        {/* Right Section - Refresh Button */}
        <div className="flex items-center">
          <button
            onClick={onRefresh}
            disabled={isLoading}
            className="inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <RefreshCw className={`w-4 h-4 mr-1.5 ${isLoading ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">{isLoading ? 'Refreshing...' : 'Refresh'}</span>
            <span className="sm:hidden">{isLoading ? '...' : '↻'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
