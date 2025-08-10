import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import AppRouter from './routes';
import GlobalStyle from './styles/global'

const App: React.FC = ()  => (
  <>
    <BrowserRouter>
      <AppRouter/>
    </BrowserRouter>
    <GlobalStyle/>
  </>
 )

export default App;
