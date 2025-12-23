import React from 'react'
import productimg from '../img/product.jpeg'

import { Link } from 'react-router-dom'
import profilerLogo from '../img/products/profilr_logo.png'
import ganular from '../img/products/ganular.png'
import abstra from '../img/products/abstra.png'
import distribu from '../img/products/distribu.png'
import ateli from '../img/products/ateli.png'
import axepay from '../img/products/axepay-logo.png'
import games from '../img/products/games.png'
import genorocity from '../img/products/genorocity-logo.png'
import orgnlogo from '../img/products/orgn.png'
import nugetlogo from '../img/products/nft_logo.png'
import rdmbank from '../img/products/redm.png'
import qrguru from '../img/products/guru.png'
import mtickets from '../img/products/mtickets-logo.png'
import spune from '../img/products/spune.png'
import nroute from '../img/products/nroute.png'
import articula from '../img/products/articula-logo.png'
import travel from '../img/products/travel.png'
import phache from '../img/products/phache.png'
import doctorvid from '../img/products/doc_vid.png'
import continueLogo from '../img/products/continue.png'
import ijobs from '../img/products/ijobs.png'
import check2 from '../img/products/check2.png'
import escl from '../img/products/escl.png'
import fx from '../img/products/fx.png'

function ProductList() {
    return (
        <div>
            <div className='container-fluid pt-5 pb-5'>
                <div className='row'>
                    <div className='col-sm-12 product-div pb-5 mt-3'>
                        {/* <img src={productimg} alt='' className='width-100' /> */}
                        <div className='row'>
                            <div className='col-sm-4 pb-2'>
                                <div>
                                    <h3 className='text-center'>AI EXTERNAL COLLECTION ASSEMBLY</h3>
                                    <div className='row'>
                                        <div className='col-sm-6 '>
                                            <div className='min-box pt-10'>
                                                Lead /Investigation
                                            </div>
                                        </div>
                                        <div className='col-sm-6'>
                                            <div className='min-box'>
                                                <Link to='https://profilr.social/' target='_blank'>
                                                    <img src={profilerLogo} alt='' />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    <div className='row pt-2'>
                                        <div className='col-sm-6 '>
                                            <div className='min-box pt-10'>
                                                AI Chat Bot
                                            </div>
                                        </div>
                                        <div className='col-sm-6'>
                                            <div className='min-box'>
                                                <Link to='https://abotslife.com/' target='_blank'>
                                                    <img src={abstra} alt='' className='hight-43' />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    <div className='row pt-2'>
                                        <div className='col-sm-6 '>
                                            <div className='min-box pt-10'>
                                                Email & Campaign Management
                                            </div>
                                        </div>
                                        <div className='col-sm-6'>
                                            <div className='min-box'>
                                                <Link to='https://distributer.email/' target='_blank'>
                                                    <img src={distribu} alt='' className='hight-43' />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    <div className='row pt-2'>
                                        <div className='col-sm-6 '>
                                            <div className='min-box pt-10'>
                                                Social Media Posting & Management
                                            </div>
                                        </div>
                                        <div className='col-sm-6'>
                                            <div className='min-box'>
                                                <Link to='https://atelier.social/' target='_blank'>
                                                    <img src={ateli} alt='' className='hight-43' />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    <div className='row pt-2'>
                                        <div className='col-sm-6 '>
                                            <div className='min-box pt-10'>
                                                AR, VR & eGames
                                            </div>
                                        </div>
                                        <div className='col-sm-6'>
                                            <div className='min-box'>
                                                <Link to='http://embassyx.games/' target='_blank'>
                                                    <img src={games} alt='' className='hight-43' />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className='col-sm-4 controller-div pb-2'>
                                <div>
                                    <h3 className='text-center'>AI INTERNAL COLLECTION LISTENER</h3>
                                </div>
                                <div className='text-center'>
                                    <Link to='https://www.genorocity.com/' target='_blank'>
                                        <img src={ganular} alt='' className='granular-img' />
                                    </Link>
                                </div>
                                <div className='text-center pt-3 width-100'>
                                    <Link to='https://axepay.com/' target='_blank'>
                                        <img src={axepay} alt='' className='granular-img' />
                                    </Link>
                                </div>
                                <div className='row pt-3'>

                                    <div className='col-sm-6'>
                                        <div className='genoro-box pt-3'>
                                            <Link to='https://www.genorocity.com/' target='_blank'>
                                                <img src={genorocity} alt='' className='' />
                                            </Link>
                                        </div>
                                        <div className='min-box pt-10'>
                                            Digital Wallet & Marketplace
                                        </div>
                                    </div>
                                    <div className='col-sm-6'>
                                        <div className='min-box'>
                                            <Link to='https://originatorx.com/' target='_blank'>
                                                <img src={orgnlogo} alt='' className='width-88' />
                                            </Link>
                                            <div>
                                                <Link to='https://nuggettrap.com/' target='_blank'>
                                                    <img src={nugetlogo} alt='' className='hight-43' />
                                                </Link>
                                                <Link to='https://redeembank.com/' target='_blank'>
                                                    <img src={rdmbank} alt='' className='hight-43' />
                                                </Link>
                                            </div>
                                        </div>
                                        <div className='min-box pt-10 mt-2'>
                                            Crypto, NFT & Tokens
                                        </div>
                                    </div>

                                    <div className='col-sm-6 mt-2'>
                                        <div className='mtickets-box pt-3'>
                                            <Link to='https://www.mtickets.events/' target='_blank'>
                                                <img src={mtickets} alt='' className='width-88' />
                                            </Link>
                                        </div>
                                        <div className='min-box pt-10'>
                                            Events & Tickets
                                        </div>
                                    </div>
                                    <div className='col-sm-6'>
                                        <div className='min-box'>
                                            <Link to='https://qr.guru/' target='_blank'>
                                                <img src={qrguru} alt='' className='width-88' />
                                            </Link>
                                        </div>
                                        <div className='min-box pt-10 mt-2'>
                                            E-Commerce
                                        </div>
                                    </div>

                                </div>
                                <div className='text-center'>
                                    <p className='text-ctrl'>Contactless</p>
                                </div>

                            </div>
                            <div className='col-sm-4 pb-3 mt-3'>
                                <div>
                                    <h3 className='text-center'>AI FRONTED ENGAGEMENT</h3>
                                </div>
                                <div className='right-box'>
                                    Video eKYC, Onboarding, Digital ID issuance
                                </div>
                                <div className='min-box pt-10 mt-2'>
                                    <h3 className='f-50'>xpay</h3>
                                </div>
                                <div className='min-box pt-10 mt-2'>
                                    Contact + Pin on Glass
                                </div>
                                <div className='min-box pt-10 mt-2 pos'>
                                    <span>POS</span>
                                    <span>KIOSK</span>
                                    <span>PCI</span>
                                    <span>VPOS</span>
                                    <span>ATM</span>
                                    <span>MPOS</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='col-sm-12 product-div pb-3'>
                        <div className='main-box'>
                            <div>
                                <Link to='https://menu.events/' target='_blank'>
                                    <img src={spune} alt='' />
                                </Link>
                            </div>
                            <div>
                                <Link to='https://www.onroute.tech/' target='_blank'>
                                    <img src={nroute} alt='' />
                                </Link>
                            </div>
                            <div>
                                <Link to='https://www.articul8te.com/' target='_blank'>
                                    <img src={articula} alt='' className='width-80' />
                                </Link>
                            </div>
                            <div>
                                <Link to='https://www.mytravel.menu/' target='_blank'>
                                    <img src={travel} alt='' />
                                </Link>
                            </div>
                            <div>
                                <Link to='https://phaces.io/' target='_blank'>
                                    <img src={phache} alt='' />
                                </Link>
                            </div>
                            <div>
                                <Link to='http://www.doctors-vid.com/' target='_blank'>
                                    <img src={doctorvid} alt='' />
                                </Link>
                            </div>
                            <div>
                                <Link to='http://continue2eat.com/' target='_blank'>
                                    <img src={continueLogo} alt='' />
                                </Link>
                            </div>
                            <div>
                                <Link to='http://ijobs.shop/index2.php' target='_blank'>
                                    <img src={ijobs} alt='' />
                                </Link>
                            </div>
                            <div>
                                <Link to='http://check21saas.com/' target='_blank'>
                                    <img src={check2} alt='' />
                                </Link>
                            </div>
                            <div>
                                <Link to='https://eschool.systems/' target='_blank'>
                                    <img src={escl} alt='' />
                                </Link>
                            </div>
                            <div>
                                <Link to='https://flexiibility.com/' target='_blank'>
                                    <img src={fx} alt='' />
                                </Link>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default ProductList