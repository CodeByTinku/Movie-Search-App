import React from 'react';
import { Loader2 } from 'lucide-react';

const Loader = () => {
  return (
    <div className="flex justify-center items-center h-64">
      <Loader2 className="w-12 h-12 text-blue-500 animate-spin" />
    </div>
  );
};

export default Loader;
