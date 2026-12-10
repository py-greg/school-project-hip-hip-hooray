import sog from "../files/sog.png";
import { useState } from 'react';

function Placeholder() {
    const text = "test"; // this will be the link to the file
    const [copied, setCopied] = useState(false);
    
    return (
        <header className="Top-header">
            <h1 className="BlackText">
                FILE UPLOADED!
            </h1>

            <p className="BlackText">Scan the QR code to download the file:</p>
            <img src={sog} alt="Soggy cat" className="QR-code"/> {/* this will be a qr code */}
            
            <br></br>
            <p className="BlackText">Copy the link to the file:</p>
            <div style={{ display: 'inline-flex', gap: '8px' }}>
                <input type="text" value={text} readOnly />
                <button type="button" className="upload-btn" onClick={() => {
                navigator.clipboard.writeText(text);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 1500);
                }}>
                    {copied ? <p>Copied!</p> : <p>Copy</p>}
                </button>
                </div>
        </header>
    )
}

export default Placeholder;