'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const clientData = [
  { name: 'Active', value: 3824, color: '#dc2626', size: 180 },
  { name: 'InActive', value: 541, color: '#ef4444', size: 120 },
  { name: 'Online', value: 60, color: '#f97316', size: 80 },
  { name: 'New', value: 2, color: '#16a34a', size: 40 }
];

export default function ClientsChart() {
  return (
    <Card className="bg-white dark:bg-gray-800">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
          CLIENTS
        </CardTitle>
        <Button variant="outline" size="sm" className="text-red-600 border-red-600 hover:bg-red-50">
          Download Report
        </Button>
      </CardHeader>
      <CardContent className="p-6">
        <div className="relative h-80 flex items-center justify-center">
          {/* Bubble Chart - Manual positioning to match the image */}
          <div className="relative w-full h-full">
            {/* Active - Large red circle */}
            <div 
              className="absolute rounded-full flex items-center justify-center text-white font-bold text-2xl"
              style={{
                backgroundColor: '#dc2626',
                width: '180px',
                height: '180px',
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)'
              }}
            >
              3824
            </div>
            
            {/* InActive - Medium red circle */}
            <div 
              className="absolute rounded-full flex items-center justify-center text-white font-bold text-xl"
              style={{
                backgroundColor: '#ef4444',
                width: '120px',
                height: '120px',
                right: '20px',
                top: '30px'
              }}
            >
              541
            </div>
            
            {/* Online - Small orange circle */}
            <div 
              className="absolute rounded-full flex items-center justify-center text-white font-bold text-lg"
              style={{
                backgroundColor: '#f97316',
                width: '80px',
                height: '80px',
                left: '30px',
                top: '40px'
              }}
            >
              60
            </div>
            
            {/* New - Smallest green circle */}
            <div 
              className="absolute rounded-full flex items-center justify-center text-white font-bold text-sm"
              style={{
                backgroundColor: '#16a34a',
                width: '40px',
                height: '40px',
                left: '60px',
                bottom: '40px'
              }}
            >
              2
            </div>
          </div>
        </div>
        
        {/* Legend */}
        <div className=" flex gap-3 mt-1">
          {clientData.map((item) => (
            <div key={item.name} className="flex items-center space-x-2">
              <div 
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: item.color }}
              ></div>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}