export default function Footer()
{
    return (
        <footer className="bg-gray-950 text-white py-12 px-20">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-12 gap-12 mb-8">
                    {/* Column 1: Logo and Description */}
                    <div className="col-span-3">
                        <div className="mb-4">
                            <img 
                                src="https://www.kfintech.com/new-assets/images/logo/kfintech-monochrome.svg" 
                                alt="KFintech Logo"
                                width="160"
                                className="mb-2"
                            />
                        </div>
                        <p className="text-gray-400 text-xs leading-relaxed text-justify">
                            KFintech serves the mission-critical needs of asset managers with clients spanning mutual funds, AIFs (alternative investments), pension, wealth managers and corporates in India and abroad. The company provides SaaS based end-to-end transaction management, channel management, compliance solutions, data analytics and various other digital services to asset managers across segments, as well as outsourcing services for global players.
                        </p>
                    </div>

                    {/* Column 2: About Us & Mutual Fund Solutions */}
                    <div className="col-span-3">
                        <h4 className="text-gray-300 font-bold text-xs mb-4 uppercase tracking-wider">ABOUT US</h4>
                        <ul className="space-y-1 mb-6">
                            <li><a href="#" className="text-gray-400 hover:text-blue-400 text-xs transition">About KFintech</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-blue-400 text-xs transition">Careers</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-blue-400 text-xs transition">Contact Us</a></li>
                        </ul>

                        <h4 className="text-gray-300 font-bold text-xs mb-4 uppercase tracking-wider">MUTUAL FUND SOLUTIONS</h4>
                        <ul className="space-y-1">
                            <li><a href="#" className="text-gray-400 hover:text-blue-400 text-xs transition">Distributor Solutions</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-blue-400 text-xs transition">Channel Partner Solutions</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-blue-400 text-xs transition">Mutual Fund Investor Solutions</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-blue-400 text-xs transition">Korp Connect</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-blue-400 text-xs transition">RIA Solutions</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-blue-400 text-xs transition">AMC Solutions</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-blue-400 text-xs transition">Financial Solutions</a></li>
                        </ul>
                    </div>

                    {/* Column 3: Corporate Registry, Pension */}
                    <div className="col-span-3">
                        <h4 className="text-gray-300 font-bold text-xs mb-4 uppercase tracking-wider">CORPORATE REGISTRY</h4>
                        <ul className="space-y-1 mb-6">
                            <li><a href="#" className="text-gray-400 hover:text-blue-400 text-xs transition">Karisma</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-blue-400 text-xs transition">Evoting</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-blue-400 text-xs transition">Fintrak</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-blue-400 text-xs transition">Kprism</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-blue-400 text-xs transition">Kreation</a></li>
                        </ul>

                        <h4 className="text-gray-300 font-bold text-xs mb-4 uppercase tracking-wider">NATIONAL PENSION SYSTEM</h4>
                        <ul className="space-y-1">
                            <li><a href="#" className="text-gray-400 hover:text-blue-400 text-xs transition">NPS</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-blue-400 text-xs transition">CRA Login</a></li>
                        </ul>
                        <h4 className="text-gray-300 font-bold text-xs mb-4 uppercase tracking-wider">GLOBAL BUSINESS SOLUTIONS</h4>
                        <ul className="space-y-1 mb-6">
                            <li><a href="#" className="text-gray-400 hover:text-blue-400 text-xs transition">Mortgage Solutions</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-blue-400 text-xs transition">Investors Solutions</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-blue-400 text-xs transition">Legal Solutions</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-blue-400 text-xs transition">Finance & Accounting Solutions</a></li>
                        </ul>
                    </div>

                    {/* Column 5: Other Solutions, Legal & Privacy, Get in Touch */}
                    <div className="col-span-3">
                        <h4 className="text-gray-300 font-bold text-xs mb-4 uppercase tracking-wider">OTHER SOLUTIONS</h4>
                        <ul className="space-y-1 mb-6">
                            <li><a href="#" className="text-gray-400 hover:text-blue-400 text-xs transition">GFS</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-blue-400 text-xs transition">PWM</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-blue-400 text-xs transition">PMS</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-blue-400 text-xs transition">AIF</a></li>
                        </ul>

                        <h4 className="text-gray-300 font-bold text-xs mb-4 uppercase tracking-wider">LEGAL & PRIVACY</h4>
                        <ul className="space-y-1 mb-6">
                            <li><a href="#" className="text-gray-400 hover:text-blue-400 text-xs transition">Terms of Use</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-blue-400 text-xs transition">Privacy Policy</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-blue-400 text-xs transition">QRTA SEBI Guidelines</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-blue-400 text-xs transition">Disclosures</a></li>
                        </ul>

                        <h4 className="text-gray-300 font-bold text-xs mb-4 uppercase tracking-wider">GET IN TOUCH</h4>
                        <ul className="space-y-1 text-xs">
                            <li><a href="tel:+914067162222" className="text-gray-400 hover:text-blue-400 transition">+91-40-67162222/+91-40-7961</a></li>
                            <li><a href="tel:9100094099" className="text-gray-400 hover:text-blue-400 transition">91000 94099</a></li>
                            <li><a href="mailto:einward.ris@kfintech.com" className="text-gray-400 hover:text-blue-400 transition break-words">einward.ris@kfintech.com</a></li>
                            <li><a href="mailto:investorsupport.mfs@kfintech.com" className="text-gray-400 hover:text-blue-400 transition break-words">investorsupport.mfs@kfintech.com</a></li>
                            <li><a href="mailto:kfinkart.support@kfintech.com" className="text-gray-400 hover:text-blue-400 transition break-words">kfinkart.support@kfintech.com</a></li>
                            <li><a href="mailto:kfinkart.distsupport@kfintech.com" className="text-gray-400 hover:text-blue-400 transition break-words">kfinkart.distsupport@kfintech.com</a></li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Border */}
                <div className="border-t border-gray-800 pt-4">
                    <p className="text-gray-500 text-xs text-center">© 2024 KFintech. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}