import * as React from 'react';
import './index.css';

export default function NavBar({ title, showBackIcon }) {
    const backHome = () => {
        window.location = "/all-report";
    }
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-0 py-3">
            <div className="container-xl">
                <a className="navbar-brand d-flex" href="#">
                    {
                        showBackIcon && (
                            <button className="btn btn-sm btn-outline-light rounded-circle mx-3" onClick={backHome}>
                                <i className="fa fa-long-arrow-left"></i>
                            </button>
                        )
                    }
                    <div className="nav-title">{title}</div>
                </a>

                <a href="/" className="d-flex align-items-lg-center mt-3 mt-lg-0">
                    <img src="https://i.ibb.co/6vYxk8n/logo.png" className="h-8" alt="..." style={{ width: '40px' }} />
                    <p className="h6 mx-2" style={{ color: 'white', paddingTop: '5px' }}>Capital Cortex</p>
                </a>
            </div>
        </nav>
    )
}
