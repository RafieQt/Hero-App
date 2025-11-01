import React from 'react';
import Navbar from '../../Components/Header/Navbar';
import Footer from '../../Components/Footer/Footer';
import ErrorMessage from '../ErrorMessage/ErrorMessage';

const ErrorPage = () => {
    return (
        <div>
            <Navbar></Navbar>
            <ErrorMessage></ErrorMessage>
            <Footer></Footer>
        </div>
    );
};

export default ErrorPage;