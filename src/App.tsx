import React, { useState } from 'react';
import { HashRouter, Switch, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { CssBaseline, ThemeProvider } from '@mui/material';
import theme from './theme';
import './App.css';
import Sidebar from './component/Sidebar';
import Wrap from './component/Wrap';
import Inner from './component/Inner';
import Home from './pages/Home';
import Project01 from './pages/Project01';
import Project02 from './pages/Project02';
import Profile from './pages/Profile';
import Cursor from './component/Cursor';

const App: React.FC = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleToggleCollapse = () => {
    setSidebarCollapsed((prev) => !prev);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <HashRouter>
        <Wrap collapsed={sidebarCollapsed}>
          <Cursor />
          <Sidebar
            collapsed={sidebarCollapsed}
            onToggleCollapse={handleToggleCollapse}
          />
          <Inner collapsed={sidebarCollapsed}>
            <AnimatePresence>
              <Switch>
                <Route path="/project01" component={Project01} />
                <Route path="/project02" component={Project02} />
                <Route path="/profile" component={Profile} />
                <Route
                  path="/"
                  exact
                  render={() => <Home collapsed={sidebarCollapsed} />}
                />
              </Switch>
            </AnimatePresence>
          </Inner>
        </Wrap>
      </HashRouter>
    </ThemeProvider>
  );
};

export default App;
