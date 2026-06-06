import React from "react";

export const ServicesSection: React.FC = () => {
  const services = [
    {
      iconBg: "bg-cyan-400",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-8 h-8 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87m9-4a4 4 0 10-8 0 4 4 0 008 0zm6 4v2a2 2 0 01-2 2h-4a2 2 0 01-2-2v-2a2 2 0 012-2h4a2 2 0 012 2z"
          />
        </svg>
      ),
      title: "Хүний нөөцийн менежмент",
      desc: (
        <>
          Ажилтны мэдээллийн нэгдсэн сан
          <br />
          Ажлын гүйцэтгэлийн үнэлгээ, KPI хяналт, Үр чадварын нөөц, сургалт
          хөгжлийн менежмент
        </>
      ),
    },
    {
      iconBg: "bg-yellow-400",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-8 h-8 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      ),
      title: "ISO стандартын хэрэгжилтийн удирдлага",
      desc: "Стандартын шаардлагуудыг ажлын урсгалтай уялдуулах, хяналт тавих боломж",
    },
    {
      iconBg: "bg-blue-500",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-8 h-8 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9 17v-2a4 4 0 018 0v2m-4-4a4 4 0 00-4 4v2a4 4 0 004 4h4a4 4 0 004-4v-2a4 4 0 00-4-4h-4z"
          />
        </svg>
      ),
      title: "Өгөгдөлд суурилсан удирдлага",
      desc: (
        <>
          Тайлан, аналитик автоматжуулалт
          <br />
          Шийдвэр гаргахад дэмжлэг үзүүлэх өгөгдлийн шинжилгээ
        </>
      ),
    },
  ];

  return (
    <section className="py-20 sm:py-24 bg-[#f5faff]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-3xl lg:text-4xl font-bold mb-3 sm:mb-6 ">
            <span className="text-[#00c6fb]"><span className='font-bold text-[#0F85EF]'>Бүгдийг</span> Нэг дор</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed text-center">
            DGTM нь зөвхөн програм хангамж биш, харин байгууллагын соёл, бодлого, <br/>
            стандарт, хүний нөөцийн хөгжил болон чанарын менежментийг нэгтгэсэн<br/>
            стратегийн түнш юм.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div key={idx} className="relative flex flex-col aspect-square items-center">
              <div
                className={`absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 ${service.iconBg} rounded-full flex items-center justify-center shadow-lg`}
              >
                {service.icon}
              </div>
              <div className="bg-white rounded-2xl p-8 pt-16 shadow-lg text-center w-full h-full">
                <h3 className="text-lg font-bold text-[#1a237e] mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-500 text-base">{service.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
