import React from 'react'
import 'animate.css';

import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'
import qrimg from '../img/qr_code.png'


import { Link } from 'react-router-dom'
const MySwal = withReactContent(Swal)

function Allsites() {
    const showPopup = (data,link)=>{
        Swal.fire({
            
            text: data,
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Go Site"
          }).then((result) => {
            if (result.isConfirmed) {
              window.location.href = link;
            }
          });
    }

    return (
        <div>
            {/* <div className='pt-5'>
                                <div className='logo-row'>
                                    <div class="flip-box">
                                        <div class="flip-box-inner">
                                            <div class="flip-box-front pt-3">
                                                <img src={genorocitylogo} alt="Paris" className='img1' />
                                            </div>
                                            <div class="flip-box-back">
                                                <h5><Link to='https://www.genorocity.com/'>Genorocity</Link> </h5>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="flip-box">
                                        <div class="flip-box-inner">
                                            <div class="flip-box-front pt-3">
                                                <img src={nftLogo} alt="Paris" />
                                            </div>
                                            <div class="flip-box-back">
                                                <h5><Link to='https://nftlimitedseries.com/'>CRYPTO & NFT</Link> </h5>
                                                
                                            </div>
                                        </div>
                                    </div>

                                    <div class="flip-box">
                                        <div class="flip-box-inner">
                                            <div class="flip-box-front pt-3">
                                                <img src={axepayLogo} alt="Paris" className='img4' />
                                            </div>
                                            <div class="flip-box-back">
                                               
                                                <p><Link to='https://axepay.com/'> Cross-border Treasury Payment Gateway with Automated FX
                                                 Trade & Settlement </Link>
                                                 </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="flip-box">
                                        <div class="flip-box-inner">
                                            <div class="flip-box-front pt-3">
                                                <img src={escl} alt="Paris" className='img4' />
                                            </div>
                                            <div class="flip-box-back">
                                                
                                                <p><Link to='https://eschool.systems/'>
                                                    Enabling online Classrooms for Schools / Colleges & Enterprises </Link> 
                                                    </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="flip-box">
                                        <div class="flip-box-inner">
                                            <div class="flip-box-front pt-3">
                                                <img src={profilerLogo} alt="Paris" />
                                            </div>
                                            <div class="flip-box-back">
                                                <p><Link to='https://profilr.social/'>Digital Professionalism & Lead Investigation Management</Link> </p>
                                            </div>
                                        </div>
                                    </div>

                                </div>
                            </div> */}

            {/* <div className='pt-5'>
                                <div className='logo-row'>
                                    <div class="flip-box">
                                        <div class="flip-box-inner">
                                            <div class="flip-box-front pt-3">
                                                <img src={mticketsLogo} alt="Paris" className='img1' />
                                            </div>
                                            <div class="flip-box-back">
                                                <p><Link to='https://www.mtickets.events/'>Digital Events & Ticketing Management (Onsite & Online)
                                                </Link> </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="flip-box">
                                        <div class="flip-box-inner">
                                            <div class="flip-box-front pt-3">
                                                <img src={articul8teLogo} alt="Paris" className='img4'  />
                                            </div>
                                            <div class="flip-box-back">
                                                <p>
                                                    <Link to='https://www.articul8te.com/'>Digital Data Room, Task, Documents & Communication Management
                                                    </Link> </p>
                                                
                                            </div>
                                        </div>
                                    </div>

                                    <div class="flip-box">
                                        <div class="flip-box-inner">
                                            <div class="flip-box-front pt-3">
                                                <img src={doc_vid} alt="Paris" className='img4' />
                                            </div>
                                            <div class="flip-box-back">
                                                
                                                <p><Link to='http://www.doctors-vid.com/'> 
                                                Tele-Medicine & Online Diagnostics </Link>
                                                 </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="flip-box">
                                        <div class="flip-box-inner">
                                            <div class="flip-box-front pt-3">
                                                <img src={abstra} alt="Paris" className='img4' />
                                            </div>
                                            <div class="flip-box-back">
                                                
                                                <p><Link to='https://abotslife.com/'>
                                                AI Chatbot || Artificial Intelligence </Link> 
                                                    </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="flip-box">
                                        <div class="flip-box-inner">
                                            <div class="flip-box-front pt-3">
                                                <img src={ijobs} alt="Paris" className='widhth-100 img1' />
                                            </div>
                                            <div class="flip-box-back">
                                                <p><Link to='http://ijobs.shop/index2.php'>
                                                QR Code based Jobs Management for Retail outlet and Enterprise</Link> </p>
                                            </div>
                                        </div>
                                    </div>

                                </div>
                            </div> */}
            <div className='pt-5'>
                <div className='row prod-row'>
                    <div className='col-sm-3'>
                        <div className='genorocity-div'
                            onClick={() => { showPopup('MARKETPLACE, LOYALTY REWARD, RETAIL & OMNI CHANNEL', 'https://www.genorocity.com/') }}
                        >
                        </div>

                        {/* <div className='eft-div_0'>
                                            <p><Link to='https://www.genorocity.com/' target='_blank'>
                                                    MARKETPLACE, LOYALTY REWARD, RETAIL & OMNI CHANNEL
                                                </Link>
                                                </p>
                                        </div> */}

                    </div>
                    <div className='col-sm-3'>
                        <div className='nft-div'
                            onClick={() => { showPopup('NFT MINTING', 'https://nftlimitedseries.com/') }}>

                        </div>
                        {/* <div className='eft-div_0'>
                                            <p>
                                                <Link to='https://nftlimitedseries.com/' target='_blank'>
                                                </Link>
                                            </p>
                                        </div> */}
                    </div>
                    <div className='col-sm-3'>
                        <div className='axepay-div'
                            onClick={() => { showPopup('DIGITAL BANKING, FX & CROSS BORDER', 'https://axepay.com/') }}
                        >

                        </div>

                    </div>
                    <div className='col-sm-3'>
                        <div className='eschool-div'
                            onClick={() => { showPopup('SCHOOL & COLLEGE MANAGEMENT', 'https://eschool.systems/') }}
                        >

                        </div>

                    </div>
                </div>
                <div className='row pt-3'>
                    <div className='col-sm-3'>
                        <div className='profilr-div'
                            onClick={() => { showPopup('LEADS EVALUATION & MANAGEMENT', 'https://profilr.social/') }}
                        >

                        </div>

                    </div>
                    <div className='col-sm-3'>
                        <div className='mtickets-div'
                            onClick={() => { showPopup('EVENTS & LEADS MANAGEMENT', 'https://www.mtickets.events/') }}
                        >
                        </div>
                        {/* <div className='eft-div_0'>
                                            <p>
                                                <Link to='' target='_blank'>
                                                    
                                                </Link>
                                            </p>
                                        </div> */}
                    </div>
                    <div className='col-sm-3'>
                        <div className='articul-div'
                            onClick={() => { showPopup('DIGITAL WORKFORCE MANAGEMENT', 'https://www.articul8te.com/') }}
                        >

                        </div>

                    </div>
                    <div className='col-sm-3'>
                        <div className='doc_vid-div'
                            onClick={() => { showPopup('ONLINE HOSPITAL & CLINIC MANAGEMENT', 'http://www.doctors-vid.com/') }}
                        >
                        </div>

                    </div>
                </div>
                <div className='row pt-3'>
                    <div className='col-sm-3'>
                        <div className='abotslife-div'
                            onClick={() => { showPopup('AI CHAT BOT', 'https://abotslife.com/') }}
                        >

                        </div>

                    </div>
                    <div className='col-sm-3'>
                        <div className='ijobs-div'
                            onClick={() => { showPopup('JOB POSTING AND MANAGEMENT', 'http://ijobs.shop/index2.php') }}
                        >

                        </div>

                    </div>
                    <div className='col-sm-3'>
                        <div className='distributer-div'
                            onClick={() => { showPopup('EMAIL MANAGEMENT', 'https://distributer.email/') }}>
                        </div>
                    </div>
                    <div className='col-sm-3'>
                        <div className='originatorx-div'
                            onClick={() => { showPopup('DIGITAL ASSETS, CRYPTO & NFT', 'https://originatorx.com/') }}
                        >
                        </div>
                    </div>
                </div>
                <div className='row pt-3'>
                    <div className='col-sm-3'>
                        <div className='guru-div'
                            onClick={() => { showPopup('CHECK MANAGEMENT & RECONCILIATION', 'https://qr.guru/') }}
                        >
                        </div>

                    </div>
                    {/* <div className='col-sm-3'>
                                        <div className='articul-div'>
                                            
                                        </div>
                                        <div className='eft-div_0'>
                                                <p>
                                                    <Link to='https://www.articul8te.com/' target='_blank'>
                                                        Digital Data Room, Task, Documents & Communication Management
                                                    </Link>
                                                </p>
                                            </div>
                                    </div> */}
                    <div className='col-sm-3'>
                        <div className='continue2eat-div'
                            onClick={() => { showPopup("We are a group of five science students obtaining bachelor's degrees in either immunology or pharmacology", 'http://continue2eat.com/') }}
                        >
                        </div>
                    </div>
                    <div className='col-sm-3'>
                        <div className='games-div'
                            onClick={() => { showPopup("VR & AR DESIGN FOR BLOCKCHAIN", 'http://embassyx.games/') }}
                        >

                        </div>

                    </div>
                    <div className='col-sm-3'>
                        <div className='flexiibility-div'
                            onClick={() => { showPopup("QUOTES, FX, CRYPTO AND STOCKS MONITORING AND TRACKING", 'http://flexiibility.com/signin') }}
                        >

                        </div>

                    </div>
                </div>
                <div className='row pt-3'>
                    <div className='col-sm-3'>
                        <div className='atelier-div'
                            onClick={() => { showPopup("SOCIAL MEDIA MANAGEMENT", 'https://atelier.social/') }}
                        >

                        </div>

                    </div>
                    <div className='col-sm-3'>
                        <div className='phaces-div'
                            onClick={() => { showPopup("FACIAL RECOGNITION 7 BIOMETRIC", 'https://phaces.io/') }}>

                        </div>
                    </div>
                    <div className='col-sm-3'>
                        <div className='redeembank-div'
                            onClick={() => { showPopup("NFT & VOUCHER REDEMPTION", 'https://redeembank.com/') }}
                        >

                        </div>

                    </div>
                    <div className='col-sm-3'>
                        <div className='metarealm-div'
                            onClick={() => { showPopup("AR + VR", 'https://metarealm.agency/') }}
                        >
                        </div>

                    </div>
                </div>
                <div className='row pt-3'>
                    {/* <div className='col-sm-3'>
                                        <div className='articul-div'>
                                            <div className='eft-div_0'>
                                                <p>
                                                <Link to='https://www.articul8te.com/' target='_blank'>
                                                    
                                                    Test
                                                </Link>
                                                </p>
                                            </div>
                                        </div>
                                    </div> */}
                    {/* <img src={spune} alt='' /> */}
                    <div className='col-sm-3'>
                        <div className='onroute-div'
                            onClick={() => { showPopup("RIDE, COURIER & TRACKING MANAGEMENT", 'https://www.onroute.tech/') }}
                        >

                        </div>

                    </div>
                    <div className='col-sm-3'>
                        <div className='mytravel-div'
                            onClick={() => { showPopup("IN-TRANSIT MENU MANAGEMENT", 'https://www.mytravel.menu/') }}
                        >

                        </div>

                    </div>
                    <div className='col-sm-3'>
                        <div className='check21saas-div'
                            onClick={() => { showPopup("CHECK MANAGEMENT & RECONCILIATION", 'http://check21saas.com/') }}
                        >

                        </div>
                    </div>
                    <div className='col-sm-3'>
                        <div className='menuevents-div'
                            onClick={() => { showPopup("MENU & CATERING MANAGEMENT", 'http://menu.events/') }}
                        >
                        </div>
                    </div>

                </div>
                <div className='row pt-3'>
                    <div className='col-sm-3'>
                        <div className='emphasispay-div'
                            onClick={() => { showPopup("APPLICATIONS MARKETPLACE & PARTNER MANAGEMENT", 'https://emphasispay.com/') }}
                        >

                        </div>

                    </div>
                </div>
            </div>

        </div>
    )
}

export default Allsites