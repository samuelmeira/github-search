import React from 'react';
import { Route, Routes, Router } from 'react-router-dom';

import Dashboard from '../pages/Dashboard';
import Repository from '../pages/Repository';

const AppRouter: React.FC = () => {
  return (
    <Routes>
      <Route path='/' Component={Dashboard}/>
      <Route path='/repositories/*'  Component={Repository} />
    </Routes>

  )
}

export default AppRouter
