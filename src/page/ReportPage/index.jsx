import axios from 'axios';
import React, { useState, useEffect, useCallback } from 'react';
import Loading from '../../component/Loading';
import NavBar from '../../component/NavBar';
import FullReport from './FullReport';
import { useParams } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL;

const ReportPage = () => {
    const { reportId } = useParams();
    const [reportData, setReportData] = useState({});
    const [loading, setLoading] = useState(true);

    const loadData = useCallback(() => {
        const apiUrl = encodeURI(`${API_URL}/userinfo?userid=${reportId}`);
        axios.get(apiUrl)
            .then((res) => {
                setReportData(res.data)
                setLoading(false);
            }).catch((err) => {
                window.alert("Kindly Refresh. Unable to fetch")
            })
    }, [reportId]);

    useEffect(() => {
        loadData()
    }, [loadData])

    return (
        <>
            <NavBar title={`Bank Admin : Form Details of ${reportId}`} showBackIcon={true} />
            <div className="request-list">
                {loading ? (
                    <Loading />
                ) : (
                    <>
                        <h5 className="px-3" style={{ textAlign: 'center', margin: '30px 10px' }}>
                            📃 Form ID : {reportId}
                        </h5>
                        <FullReport reportData={reportData} reportId={reportId} />
                    </>
                )}
            </div>
        </>
    )
}

export default ReportPage
