import React, { useState } from 'react';
import axios from 'axios';
import Modal from 'react-bootstrap/Modal';
import "./index.scss";

export default function FeedbackModal({ show, onHide, article }) {

    const [feedback, setFeedback] = useState('');
    const [rating, setRating] = useState(5);
    const [disableButton, setDisableButton] = useState(false);
    const [headingText, setHeadingText] = useState('Article Successfully Submitted !');

    const ratingChangeHandler = (id) => {
        if (id.target.id === "dizzy") setRating(1);
        else if (id.target.id === "frown") setRating(2);
        else if (id.target.id === "meh") setRating(3);
        else if (id.target.id === "happy") setRating(4);
        else if (id.target.id === "love") setRating(5);
    }

    const postDataHandler = () => {
        setHeadingText('Submitting Feedback...');
        setDisableButton(true);
        const data = {
            article: article,
            feedback: feedback,
            rating: rating
        };

        axios.post('/api/v1/feedback', data)
            .then(response => {
                setHeadingText('Feedback Submitted....Redirecting to home');
                setTimeout(() => {
                    window.location = "/";
                }, 1000);
            }).catch((err) => {
                setDisableButton(false);
                setHeadingText('Kindly retry');
            });
    }

    const handleSkipFeedback = () => {
        window.location = "/";
    }

    return (
        <>
            <Modal
                show={show}
                onHide={onHide}
                size="md"
                aria-labelledby="contained-modal-title-vcenter"
                centered
            >
                <Modal.Header>
                    <Modal.Title id="contained-modal-title-vcenter">
                        {headingText}
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <div className="text-center feedback-reaction">
                        <p>How was your experience ?</p>

                        <input type="radio" id="dizzy" name="reaction" value="dizzy" onClick={(id) => ratingChangeHandler(id)} />
                        <label htmlFor="dizzy"><i className="far fa-dizzy display-4 m-1 p-1" aria-hidden="true"></i></label>

                        <input type="radio" id="frown" name="reaction" value="frown" onClick={(id) => ratingChangeHandler(id)} />
                        <label htmlFor="frown"><i className="far fa-frown-open display-4 m-1 p-1" aria-hidden="true"></i></label>

                        <input type="radio" id="meh" name="reaction" value="meh" onClick={(id) => ratingChangeHandler(id)} />
                        <label htmlFor="meh"><i className="far fa-meh display-4 m-1 p-1" aria-hidden="true"></i></label>

                        <input type="radio" id="happy" name="reaction" value="happy" onClick={(id) => ratingChangeHandler(id)} />
                        <label htmlFor="happy"><i className="far fa-grin-beam display-4 m-1 p-1" aria-hidden="true"></i></label>

                        <input type="radio" id="love" name="reaction" value="love" onClick={(id) => ratingChangeHandler(id)} />
                        <label htmlFor="love"><i className="far fa-grin-hearts display-4 m-1 p-1" aria-hidden="true"></i></label>

                        <br />
                        <textarea
                            value={feedback}
                            onChange={(event) => setFeedback(event.target.value)}
                            id="feedback-reaction-text"
                            name="reaction"
                            placeholder="Anything More You Wanna Add... (Optional)"
                            rows="5"
                        ></textarea>
                        <br />
                        <br />
                        <button className="btn btn-secondary mr-2" onClick={handleSkipFeedback}>Skip</button>
                        <button className="btn btn-primary" disabled={disableButton} onClick={postDataHandler}>Submit</button>
                    </div>
                    <br />
                </Modal.Body>
            </Modal>
        </>
    )
}
