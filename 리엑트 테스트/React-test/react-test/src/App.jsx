import './App.css';
import React, { useCallback, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import NewsPage from './pages/NewsPage.jsx';

function App() {
    return (
        <div>
            <h1 className="react">960323-강신우 리엑트 테스트</h1>
            <Routes>
                <Route path="/" element={<NewsPage />} />
                <Route path="/:category" element={<NewsPage />} />
            </Routes>
        </div>
    );
}

export default App;
