import React from 'react';
import './App.css';
import {Route, Routes} from "react-router";
import Layout from "./components/layout";
import Tasks from "./pages/tasks";
import Settings from "./pages/settings";
import Actives from "./pages/actives";
import Base from "./pages/base";
import Team from "./pages/team";
import Clients from "./pages/clients";

function App() {
  return (
    <div className="App">
      <Routes>
          <Route path={'/'} element={<Layout/>}>
            <Route path={'/base'} element={<Base/>}/>
            <Route path={'/tasks'} element={<Tasks/>}/>
            <Route path={'/team'} element={<Team/>}/>
            <Route path={'/clients'} element={<Clients/>}/>
            <Route path={'/actives'} element={<Actives/>}/>
            <Route path={'/settings'} element={<Settings/>}/>
          </Route>
      </Routes>
    </div>
  );
}

export default App;
