
import './App.css'
import React, { Component } from 'react'
import Navbar from './components/Navbar'
import News from './components/News'
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";

export default class App extends Component {
  // apiKey = process.env.REACT_APP_NEWS_API
  apiKey = "4739d4e5d8994069be27682b6ab173dc"
  render() {
    return (
      <Router>
        <div>
          <Navbar />

          <Routes>
            <Route exact path="/general" element={<News apiKey={this.apiKey} key="general" pageSize={10} country="us" category="general" />} />
            <Route exact path="/business" element={<News  apiKey={this.apiKey} key="business" pageSize={10} country="us" category="business" />} />
            <Route exact path="/sports" element={<News  apiKey={this.apiKey} key="sports" pageSize={10} country="us" category="sports" />} />
            <Route exact path="/health" element={<News  apiKey={this.apiKey} key="health" pageSize={10} country="us" category="health" />} />
            <Route exact path="/science" element={<News  apiKey={this.apiKey} key="science" pageSize={10} country="us" category="science" />} />
            <Route exact path="/technology" element={<News  apiKey={this.apiKey} key="technology" pageSize={10} country="us" category="technology" />} />
            <Route exact path="/entertainment" element={<News  apiKey={this.apiKey} key="entertainment" pageSize={10} country="us" category="entertainment" />} />
          </Routes>
        </div>
      </Router>
    );
  }
}
