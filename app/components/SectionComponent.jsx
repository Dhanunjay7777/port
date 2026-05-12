export default function Section()
{
    return <div className="bg-black text-white flex flex-row items-center justify-center gap-20 px-20 py-24 min-h-screen">
        <div className="flex flex-col max-w-2xl">
            <p className="text-white text-5xl font-bold mb-8">Why KFintech?</p>
            <p className="text-blue-400 text-2xl font-semibold mb-8">Secure Hyperscale Platform</p>
            <p className="text-gray-400 text-lg leading-relaxed">KFintech's asset management platforms are the leading investor and Issuer servicing platforms. Our platforms are highly resilient, secure and scalable even as they are built on mobile-first micro services architecture driven and cloud-ready frameworks. KFintech has country specific platforms for asset classes of Mutual Funds, ETFs, Alternatives and Pensions for investor servicing & equities and bonds for issuer servicing. KFintech platforms and data are hosted in Tier IV data centers.</p>
        </div>
        <div className="flex items-center justify-center">
            <img 
                width="450"
                height="450"
                src="https://www.kfintech.com/wp-content/uploads/2023/11/Group-1000002745.png"
            />
        </div>
    </div>;
}