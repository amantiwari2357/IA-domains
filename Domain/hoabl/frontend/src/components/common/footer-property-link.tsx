import Link from "next/link";

export default function FooterPropertyLink() {
    const properties = [
        {
            name: "Property in Aerocity",
            link: "/properties/aerocity",
        },
        {
            name: "Property in Greater Kailash",
            link: "/properties/greater-kailash-1",
        },
        {
            name: "Property in Dwarka Sector",
            link: "/properties/dwarka-sector-1",
        },
        {
            name: "Property in Greater Kailash",
            link: "/properties/greater-kailash-1",
        },
        {
            name: "Property in Kirti Nagar",
            link: "/properties/kirti-nagar",
        },
        {
            name: "Property in Patpar Ganj",
            link: "/properties/patpar-ganj",
        },
        {
            name: "Property in Shyam Vihar",
            link: "/properties/shyam-vihar",
        },
        {
            name: "Property in Vasant Vihar",
            link: "/properties/vasant-vihar",
        },
    ]
    return (
        <div className="bg-[#e6efff] p-8">
            <div className="container max-w-7xl mx-auto">
            <h3 className="text-[#132746] font-poppins text-lg md:text-2xl mb-4 text-center">Properties in <span className="text-[#005780] font-bold">Mumbai For Sale</span></h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-[12px] md:text-[14px] text-gray-600">
                <div className="col-span-1">
                    {properties.map((property, index) => (
                        <div key={index} className="mb-1">
                        <Link title={property.name} href={property.link}>{property.name}</Link>
                        </div>
                    ))}
                </div>
                <div className="col-span-1">
                    {properties.map((property, index) => (
                        <div key={index} className="mb-1">
                        <Link title={property.name} href={property.link}>{property.name}</Link>
                        </div>
                    ))}
                </div>
                <div className="col-span-1">
                    {properties.map((property, index) => (
                        <div key={index} className="mb-1">
                        <Link title={property.name} href={property.link}>{property.name}</Link>
                        </div>
                    ))}
                </div>
                <div className="col-span-1">
                    {properties.map((property, index) => (
                        <div key={index} className="mb-1">
                        <Link title={property.name} href={property.link}>{property.name}</Link>
                        </div>
                    ))}
                </div>
                </div>
            </div>
        </div>
    )
}