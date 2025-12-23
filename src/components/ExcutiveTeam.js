import React from 'react'
import TopMenu from './TopMenu'
import NavbarMenu from './NavbarMenu'
import Footer from './Footer'
import twiter from '../img/team/icons8-twitter-circled.gif'
import linkden from '../img/team/icons8-linkedin-circled.gif'
import email from '../img/team/email.png';

import ceo from '../img/team/ceo.png'
import dhar from '../img/team/president.png'
import founder from '../img/team/founder.png';
import cto from '../img/team/cto.png';
import manager from '../img/team/manager.png'
import cpa from '../img/team/cpa.png';
import Repchuk from '../img/team/repchuk.png';
import gina from '../img/team/gina.png';
import last_tem from '../img/team/last_tem.png';

import { Button } from 'reactstrap'


function ExcutiveTeam() {
    return (
        <div>
            <TopMenu />
            <NavbarMenu />
            <div className='bg-about'>
                <div className='container pt-5 about-a'>
                    <h2 className='text-light'>Executive Team</h2>
                    <p className='text-light'>Home / Executive Team</p>
                </div>
            </div>
            <div>
                <div className='container pt-5 pb-5'>
                    <div className='row our-team'>
                        <div className='col-sm-12'>
                            <p className='text-team'>
                                Dynamic Business Executives with a proven track record in Payment technology and Startup growth.
                                Experts in driving innovation, scaling operations, and delivering strategic solutions that enhance
                                customer experiences and boost revenue. Adept at building high-performing teams and forging strategic
                                partnerships to accelerate business success in competitive markets.
                            </p>
                        </div>
                        <div className='col-sm-6 border-right-10'>
                            <div className='text-center'>
                                <img src={ceo} alt='' />
                                <h3>Massimo Barone</h3>
                                <Button color='primary'>CEO and Founder</Button>
                                <div class="sosl">
                                    {/* https://twitter.com/massimobarone */}
                                    <a href="https://twitter.com/massimobarone" target="_blank">
                                        <img src={twiter} alt='' />
                                    </a>

                                    <a href="https://www.linkedin.com/in/massimo-barone-1401227/" target="_blank">
                                        {/* https://www.linkedin.com/in/massimo-barone-1401227/   mbarone@smartcardmarketingsystems.com */}
                                        <img src={linkden} />
                                    </a>
                                    <a href="mailto:mbarone@smartcardmarketingsystems.com">
                                        <img src={email} alt='' />
                                    </a>
                                </div>
                            </div>
                            <p className='pt-3 text-justify text-team'>
                                {/* A Montreal born entrepreneur with over 25 years of entrepreneurial experience. Mr.
                                Barone joined the technology sector in the late 90's after leaving the family Restaurants and Hotel
                                Concessions business. Initially leaving the industry to be part of one of the first online bank offerings
                                by the Major 5 in Canada in the early 90's, Mbanx, he realized the possibilities and immediately began
                                focusing his interests in the alternative payments sector. This transition became the foundation for
                                his technology expertise and start-ups throughout the 90's and his success today at SmartCard Marketing
                                Sys Inc OTC:SMKG. .... */}
                                A Montreal born entrepreneur with over 25 years of entrepreneurial experience. Mr. Barone joined the technology sector in the late
                                90's after leaving the family Restaurants and Hotel Concessions business. Initially leaving the industry to be part of one of the
                                first online bank offerings by the Major 5 in Canada in the early 90's, Mbanx, he realized the possibilities and immediately began
                                focusing his interests in the alternative payments sector. This transition became the foundation for his technology
                                expertise and start-ups throughout the 90's and his success today at SmartCard Marketing Sys Inc OTC:SMKG. <br /><br />

                                During the past 25 years he founded three tech companies, each of which were successful in securing multiple series of investment
                                rounds of capital, both from the private and institutional sectors. Additionally, all 3 tech companies were transformed from
                                private to Public Co's each within their first 2-3 years of inception. <br /><br />

                                Mr. Barone has developed a significant network of people, financial institutions and enterprises around the globe. He has also
                                developed a significant reach into Asia & India. <br /><br />

                                Today Mr. Barone continues to develop and implement technology solutions for the Fintech & Retail marketplace. He is the Founder &
                                CEO of SmartCard Marketing Systems Inc. (OTC:SMKG) a Fintech company with Banks, Telecoms & Retail Enterprises as customers.
                                His also works with many start-ups to develop and commercialize service solutions. <br /><br />

                            </p>
                        </div>
                        <div className='col-sm-6'>
                            <div className='text-center'>
                                <img src={dhar} alt='' />
                                <h3>Dharmesh Vora</h3>
                                <Button color='primary'>President Enterprise Solutions</Button>
                                <div class="sosl">
                                    <a href="https://twitter.com/Darmess" target="_blank">
                                        <img src={twiter} alt='' />
                                    </a>

                                    <a href="https://www.linkedin.com/in/darmesv-salesspecialist/" target="_blank">
                                        <img src={linkden} />
                                    </a>
                                    <a href="mailto:dvora@smartcardmarketingsystems.com">
                                        <img src={email} alt='' />
                                    </a>
                                </div>
                            </div>
                            <p className='pt-3 text-justify text-team'>
                                {/* Dharmesh Vora is a sales specialist with 15 years of experience in Technology & Consulting Industry.
                                He is an International Trade & Business graduate with multiple diploma & PG in Electrical engineer & Management
                                studies.
                                <br />
                                He has worked a proven trac record and has worked with global organizations like Franklin Covey and Antal International
                                with extensive hands on training on global material offered by BlessingWhite, Mahaan Khalsa and Dr. Stephen Covey. */}
                                Dharmesh Vora is a sales specialist with 15 years of experience in Technology & Consulting Industry. He is an International Trade &
                                Business graduate with multiple diploma & PG in Electrical engineer & Management studies. <br /><br />

                                He has worked a proven trac record and has worked with global organizations like Franklin Covey and Antal International with extensive
                                hands on training on global material offered by BlessingWhite, Mahaan Khalsa and Dr. Stephen Covey. <br /><br />

                                He is currently in the Indian subcontinent working closely with senior leadership teams, partners & distributors to identify
                                the opportunities & challenges faced in the organization & design a best fit solution. <br /><br />

                                At SMKG he has collaborated with major channels & institution like Mumbai Fintech Hub, Visa Net, Wipro, Compuage Ltd. enabling a wider
                                reach through their network in SAARC, EU, Middle East & Africa region. <br /><br />

                            </p>
                        </div>

                    </div>

                    <div className='row our-team pt-5'>
                        <div className='col-sm-6 border-right-10'>
                            <div className='text-center'>
                                <img src={founder} alt='' />
                                <h3>Paolo Continelli</h3>
                                <Button color='primary'>CBDO</Button>
                                <div class="sosl">
                                    <a href="https://twitter.com/ContinelliPaul" target="_blank">
                                        <img src={twiter} alt='' />
                                    </a>

                                    <a href="https://www.linkedin.com/in/paolo-continelli-6592a17a/" target="_blank">
                                        <img src={linkden} />
                                    </a>
                                    <a href="mailto:pcontinelli@smartcardmarketingsystems.com">
                                        <img src={email} alt='' />
                                    </a>
                                </div>
                            </div>
                            <p className='pt-3 text-justify text-team'>
                                {/* Mr. Continelli has over 20 years of experience as an entrepreneur and a visionary in the payment and technology space.
                                He has extensive experience in general contracting having grown into a family business, which he then took operational
                                and sales control in the late 90's and successfully tripled the sales and fleet of the company and later sold. Since
                                then he got involved in the payment sector looking for a challenge and change. .... */}
                                Mr. Continelli has over 20 years of experience as an entrepreneur and a visionary in the payment and technology space.
                                He has extensive experience in general contracting having grown into a family business, which he then took operational
                                and sales control in the late 90's and successfully tripled the sales and fleet of the company and later sold.
                                Since then he got involved in the payment sector looking for a challenge and change. He has been involved in multiple start-ups from
                                initial seed capital, concept to live production while working in global markets. During the past 10 years he has worked extensively
                                with banks, telecoms and variety of businesses in Asia to implement payment applications., Mr. Continelli is currently responsible for
                                business development in multiple markets for SmartCard Marketing Systems Inc.

                            </p>
                        </div>
                        <div className='col-sm-6'>
                            <div className='text-center'>
                                <img src={cto} alt='' />
                                <h3>Lee Tang </h3>
                                <Button color='primary'>CTO</Button>
                                <div class="sosl">
                                    {/* <a href="https://www.linkedin.com/in/leetang/" target="_blank">
                                        <img src={twiter} alt='' />
                                    </a> */}
                                    <a href="https://www.linkedin.com/in/leetang/" target="_blank">
                                        <img src={linkden} />
                                    </a>
                                    <a href="mailto:ltang@smartcardmarketingsystems.com">
                                        <img src={email} alt='' />
                                    </a>
                                </div>
                            </div>
                            <p className='pt-3 text-justify text-team'>
                                {/* Mr. Tang graduates from Concordia University with a Bachelor degree in Computer Science is a seasoned senior IT consultant
                                with more than 20 years of experience in IT and Telecom sectors. He worked with clients from various industries like FinTech,
                                Pharmaceutical, Marketing, Retail, BPO, Nature Resources and International Trading. He held many important key IT roles
                                and positions in his IT life, from Systems Director, to Data Center Architect, to VP of IT and Security, to CTO.
                                His broad knowledge of different aspects of the IT makes him a great asset to any company. ... */}
                                Mr. Tang graduates from Concordia University with a Bachelor degree in Computer Science is a seasoned senior IT consultant with more
                                than 20 years of experience in IT and Telecom sectors. He worked with clients from various industries like FinTech, Pharmaceutical,
                                Marketing, Retail, BPO, Nature Resources and International Trading. He held many important key IT roles and positions in his IT life,
                                from Systems Director, to Data Center Architect, to VP of IT and Security, to CTO. His broad knowledge of different aspects of the IT
                                makes him a great asset to any company.<br /><br />

                                Mr. Tang's extensive experience on new start-ups grants him to be an ideal partner to have on new ventures.
                                He knows no single approach is the right one for every start-up company, the dynamic environment and limited
                                resources of the start-ups make each one very unique and challenge. That's why Lee often finds creative
                                solutions in order to satisfy the specific needs from business side, helping company to reduce TCO while maximizing ROI, paving the way
                                towards success.
                            </p>
                        </div>

                    </div>

                    <div className='row our-team pt-5'>
                        <div className='col-sm-6 border-right-10'>
                            <div className='text-center'>
                                <img src={manager} alt='' />
                                <h3>Michele (Mike) Tasillo </h3>
                                <Button color='primary'>Finance Manager</Button>
                                <div class="sosl">
                                    <a href="https://twitter.com/Miketasillo" target="_blank">
                                        <img src={twiter} alt='' />
                                    </a>

                                    <a href="https://www.linkedin.com/in/mike-tasillo-aa934b80/" target="_blank">
                                        <img src={linkden} />
                                    </a>
                                    <a href="mailto:mtasillo@smartcardmarketingsystems.com">
                                        <img src={email} alt='' />
                                    </a>
                                </div>
                            </div>
                            <p className='pt-3 text-justify text-team'>
                                Mr. Michele Tasillo, also known as Mike, serves as a Finance Manager of Smart Card Marketing Systems Inc. Mr. Tasillo was the Founder of Hybrid PayTech World Inc. (known as Freeport Capital Inc.), served as President and Chief Financial Officer until January 2014. He has been active as a Consultant and Educator for the past 20 years, specializing in ISO Certification Standards in the Urban Planning in the Construction Industry dealing with Municipal, Provincial and Foreign contracts. He also brings vast experience with project management, implementation and deployment of products. He served as a Director of Hybrid PayTech World Inc. (Freeport Capital Inc.) from November 19, 2009 to February 8, 2014.

                            </p>
                        </div>
                        <div className='col-sm-6'>
                            <div className='text-center'>
                                <img src={cpa} alt='' />
                                <h3>Eric M. Sherb  </h3>
                                <Button color='primary'>CPA</Button>
                                <div class="sosl">
                                    {/* <a href="https://twitter.com/massimobarone" target="_blank">
                                        <img src={twiter} alt='' />
                                    </a> */}
                                    <a href="https://www.linkedin.com/in/eric-sherb-395aa826/" target="_blank">
                                        <img src={linkden} />
                                    </a>
                                    {/* <a href="mailto:mbarone@smartcardmarketingsystems.com">
                                        <img src={email} alt='' />
                                    </a> */}
                                </div>
                            </div>
                            <p className='pt-3 text-justify text-team'>
                                Eric is a CPA with over 11 years experience in accounting advisory, auditing and mergers and acquisitions. He began his career at PricewaterhouseCoopers and has several years’ experience in mid‐size audit and consulting firms with clients in a variety of industries. Eric is the founder of EMS Consulting Services, which provides outsourced CFO services to private and public companies. Eric has extensive experience in SEC financial reporting, audit and IPO readiness, financial modeling and technical advisory. Eric graduated with a BBA from Emory University in Accounting and Finance.
                            </p>
                        </div>
                        <div className='col-sm-6'>
                            <div className='text-center'>
                                <img src={Repchuk} alt='' />
                                <h3>Gary Repchuk</h3>
                                <Button color='primary'>Strategic Advisor ASEAN Region</Button>
                                <div class="sosl">
                                    {/* <a href="https://twitter.com/massimobarone" target="_blank">
                                        <img src={twiter} alt='' />
                                    </a> */}
                                    <a href="https://www.linkedin.com/in/garyrepchuk/" target="_blank">
                                        <img src={linkden} />
                                    </a>
                                    <a href="mailto:gary@xpay.world">
                                        <img src={email} alt='' />
                                    </a>
                                </div>
                            </div>
                            <p className='pt-3 text-justify text-team'>
                                Mr. Repchuk has over thirty year's management/executive experience and technical skills in Mobile Payments, Banking, Payment Processing, and Financial Technology complemented by a Master of Business Administration. An Operations Professional that utilizes the new technologies to deliver process improvement to global enterprises.
                                <br />
                                He previously led an innovative team of software development professionals that delivered a payment omni-channel ecosystem now processing for multiple Global Partners in the Airline, Telecom and Cryptocurrency industries. The middleware platform enabled the simultaneous management of Enterprises, Merchants, SmartPOS, Banks, Fintech’s and global processors. As a highly motivated executive and a collaborative negotiator, he successfully directs enterprise wide cross-functional projects, fosters new global relationships.
                                <br />
                                Previously carved out a unique strategy that has attracted the world's largest SmartPOS manufactures to the VPI Mobile Laboratory that housed a payment switch, fintech gateway, and a certified key injection facility that doubled as an acquirer certification facility. Delivered a true All-In-One mobile payment platform that supports stand-alone and semi-integrated solutions and has captured the attention of national and international institutions interested in managing every aspect of their payment requirements.

                            </p>
                        </div>
                        <div className='col-sm-6'>
                            <div className='text-center'>
                                <img src={gina} alt='' />
                                <h3>Gina Leslie LL.B.</h3>
                                <Button color='primary'>VP - Compliance & AML</Button>
                                <div class="sosl">
                                    {/* <a href="https://twitter.com/massimobarone" target="_blank">
                                        <img src={twiter} alt='' />
                                    </a> */}
                                    <a href="https://www.linkedin.com/in/ginamleslie/" target="_blank">
                                        <img src={linkden} />
                                    </a>
                                    <a href="mailto:gleslie@axepay.com">
                                        <img src={email} alt='' />
                                    </a>
                                </div>
                            </div>
                            <p className='pt-3 text-justify text-team'>
                                Gina commenced her legal career in Toronto practicing Securities Law and reviewing contests for clients. When Canada’s largest casino, Caesars Windsor, opened for business, she was appointed the first Vice-President, General Counsel and Compliance Officer in the gaming industry in Ontario, Canada.  In this role Gina was responsible for overseeing and managing all legal and regulatory aspects of the Company’s operations including gaming, anti-money laundering and privacy law matters.  Her role also included being a member of the Executive Committee and leading various departments including Purchasing, Internal Audit, Risk Management, and Compliance.
                                <br />
                                Gina is known for her ability to provide a business approach to legal issues and to develop creative solutions in an exceptionally fast-paced and newly emerging regulatory environment.  In doing so she supported customer service goals while maintaining compliance with the legal framework in a highly regulated industry.
                                <br />
                                Gina is Founder and President of Axepay Inc. a private company with proprietary business relationships servicing fintechs, banks, governments, enterprise and business (b2b, b2c, b2b2c) for a combination of services in the payments industry. She has experience in the payments industry as an entrepreneur in emerging markets including China, Vietnam, and the Philippines and with a bitcoin exchange in Hong Kong.
                                <br />
                                Throughout her career, Gina has developed and fostered positive relationships and communication with key stakeholders, clients, co-workers and various officials and government agencies and has been active in her community.  Gina was Chair of the Windsor Chamber of Commerce and a member of the Board of Directors, a member of the Board of Directors of the Windsor Essex County Development Commission, a member of the Odette Management Advisory Board at the University of Windsor and a member of the Board of Governors at St. Clair College.

                            </p>
                        </div>

                    </div>

                    {/*  */}
                    <div className='row our-team pt-5'>
                        
                        <div className='col-sm-6'>
                            <div className='text-center'>
                                <img src={last_tem} alt='' />
                                <h3>Ronald Cardoza</h3>
                                <Button color='primary'>Pre-Sales & Product Specialist</Button>
                                <div class="sosl">
                                    {/* <a href="https://twitter.com/massimobarone" target="_blank">
                                        <img src={twiter} alt='' />
                                    </a> */}
                                    {/* <a href="https://www.linkedin.com/in/ginamleslie/" target="_blank">
                                        <img src={linkden} />
                                    </a>
                                    <a href="mailto:gleslie@axepay.com">
                                        <img src={email} alt='' />
                                    </a> */}
                                </div>
                            </div>
                            <p className='pt-3 text-justify text-team'>
                                Mr. Cardoza is a seasoned professional with over 20 years of experience in Learning & Development, Service Delivery, Client Success, and Pre-Sales across global enterprise environments. Based in Mumbai, he has built a strong reputation for driving operational excellence, strengthening workforce capabilities, and delivering high-impact service experiences for multinational and enterprise clients.

                                <br /><br />
                                A certified Six Sigma Green Belt and a recognized Learning Champion, he continues to collaborate with diverse teams and leadership groups to strengthen service excellence, digital adoption, and organizational learning strategies. He brings a unique combination of business understanding, product expertise, and people-centric leadership to every engagement.

                                <br /><br />
                                In Learning & Development, Mr. Cardoza has designed and delivered comprehensive programs spanning onboarding, technical skills, behavioral competencies, and leadership development. He has implemented blended learning methodologies, LMS governance, and continuous improvement systems, driving organization-wide capability enhancement.

                                <br /><br />
                                He has collaborated with major institutions including Tata Consultancy Services (TCS) and Accenture (formerly Zenta), partnering with global teams, enterprise clients, and senior leadership groups to strengthen service delivery, product enablement, and organizational capability development.


                            </p>
                        </div>

                    </div>
                    {/*  */}

                </div>
            </div>
            <Footer />
        </div >
    )
}

export default ExcutiveTeam