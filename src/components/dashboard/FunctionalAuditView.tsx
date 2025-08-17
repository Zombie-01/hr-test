import React, { useState } from "react";
import { Download, FileText, CheckSquare } from "lucide-react";
import { Button } from "../ui/Button";

export const FunctionalAuditView: React.FC = () => {
  const [activeTab, setActiveTab] = useState("functional-audit");
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<number, string>
  >({});

  const tabs = [
    { id: "functional-audit", label: "Functional Audit" },
    { id: "report", label: "Тайлан" },
    { id: "recommendations", label: "Зөвлөмж" },
  ];

  const handleAnswerChange = (questionId: number, answer: string) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }));
  };

  const auditQuestions = [
    {
      id: 1,
      question:
        "Танай байгууллага апсын хараа, эрхэм зорилгоо тодорхойлсон уу?",
    },
    {
      id: 2,
      question:
        "Танай байгууллага апсын хараа, эрхэм зорилгоо тодорхойлсон уу?",
    },
    {
      id: 3,
      question:
        "Байгууллагын апсын хараа, эрхэм зорилготой ажилтнуудын зорилго нийцдэг үү?",
    },
    {
      id: 4,
      question:
        "Байгууллагынхаа үрт, дүнд болон богино хугацааны зорилгуудыг тодорхойлсон уу?",
    },
    {
      id: 5,
      question: "Зорилгуудаа хүрэх стратегиудаа тодорхойлсон уу?",
    },
    {
      id: 6,
      question: "Компани стратеги төлөвлөгөө боловсруулдаг уу?",
    },
    {
      id: 7,
      question: "Жил бүр бизнес төлөвлөгөө боловсруулдаг уу?",
    },
    {
      id: 8,
      question:
        "Бизнес төлөвлөгөөний биелэлтийг хянах, сайжруулалт хийж чаддаг уу?",
    },
    {
      id: 9,
      question:
        "ХН-н төлөвлөл нь удирдлагын/менежментийн багийн гишүүн мөн үү?",
    },
    {
      id: 10,
      question: "ХН-н төлөвлөл компанийн стратеги төлөвлөлтөнд оролцдог уу?",
    },
    {
      id: 11,
      question: "ХН-ын багтаасан бодлогууд бий юу?",
    },
    {
      id: 12,
      question: "ХН-н багтагдсан стратеги бий юу?",
    },
    {
      id: 13,
      question:
        "Хүний нөөцийн бодлого болон стратеги нь байгууллагын зорилгууд болон стратеги чиглэлтэй нийцдэг үү?",
    },
    {
      id: 14,
      question:
        "Хүний нөөцийн бодлого болон стратеги нь үйл ажиллагааны онцлог болон байгууллагын соёлтой нийцдэг үү?",
    },
    {
      id: 15,
      question:
        "Хүний нөөцийн бодлого, стратегийг хэрэгжүүлэх зарчим тодорхойлсон уу?",
    },
    {
      id: 16,
      question:
        "Хүний нөөцийн бодлого боловсруулахдаа хуулъ тогтоомж болон хүний нөөцийн өнөөгийн байдлыг харгалзан үзсэн үү?",
    },
  ];

  const getRowClass = (index: number) => {
    if (index === 10) return "bg-blue-100"; // Highlighted row
    return index % 2 === 0 ? "bg-white" : "bg-gray-50";
  };

  return (
    <div className="flex h-full">
      {/* Left sidebar with numbers */}
      <div className="w-48 bg-gray-50 border-r border-gray-200 p-4">
        <div className="flex items-center mb-4">
          <span className="text-lg font-semibold text-gray-900">+ ≡ 30401</span>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 p-6 bg-white">
        {/* Tab Navigation */}
        <div className="flex space-x-1 bg-gray-50 p-1 rounded-lg mb-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? "bg-blue-600 text-white shadow-md"
                  : "text-gray-600 hover:text-gray-900 hover:bg-white"
              }`}>
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "functional-audit" && (
          <>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Functional Audit
                </h2>
                <p className="text-gray-600">1. Бодлого, төлөвлөлт</p>
              </div>
              <div className="flex items-center space-x-3">
                <Button variant="outline">
                  <FileText className="w-4 h-4 mr-2" />
                  Тайлан
                </Button>
                <Button variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Татах
                </Button>
                <Button variant="primary">Хадгалах</Button>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200">
                    <th className="text-left py-4 px-3 font-semibold text-gray-900 w-12">
                      №
                    </th>
                    <th className="text-left py-4 px-3 font-semibold text-gray-900">
                      Хэмжих үзүүлэлтүүд
                    </th>
                    <th className="text-left py-4 px-3 font-semibold text-gray-900 w-32">
                      Үнэлгээ
                    </th>
                    <th className="text-left py-4 px-3 font-semibold text-gray-900">
                      Нотолгоо баримтжуулалт
                    </th>
                    <th className="text-left py-4 px-3 font-semibold text-gray-900 w-24">
                      Зөвлөмж
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {auditQuestions.map((question, index) => (
                    <tr
                      key={question.id}
                      className={`border-b border-gray-100 ${getRowClass(
                        index
                      )}`}>
                      <td className="py-4 px-3 text-gray-900 font-medium">
                        {question.id}
                      </td>
                      <td className="py-4 px-3 text-gray-900">
                        {question.question}
                      </td>
                      <td className="py-4 px-3">
                        <select
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                          value={selectedAnswers[question.id] || "сонгоно уу"}
                          onChange={(e) =>
                            handleAnswerChange(question.id, e.target.value)
                          }>
                          <option value="сонгоно уу">сонгоно уу</option>
                          <option value="Тийм">Тийм</option>
                          <option value="Үгүй">Үгүй</option>
                          <option value="Хэсэгчлэн">Хэсэгчлэн</option>
                        </select>
                      </td>
                      <td className="py-4 px-3 text-gray-700">
                        {/* Empty for now - can be filled with evidence */}
                      </td>
                      <td className="py-4 px-3 text-gray-700">
                        {/* Empty for now - can be filled with recommendations */}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Section divider */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold text-blue-900 mb-2">
                  Стратеги төлөвлөлтийн үнэлгээ
                </h3>
                <p className="text-blue-700 text-sm">
                  Энэ хэсэгт байгууллагын стратеги төлөвлөлтийн чадавхийг үнэлж,
                  сайжруулах талаарх зөвлөмжүүдийг өгнө.
                </p>
              </div>
            </div>
          </>
        )}

        {activeTab !== "functional-audit" && (
          <div className="text-center py-20">
            <div className="text-gray-400 mb-4">
              <CheckSquare className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              Энэ хэсэг хөгжүүлэгдэж байна
            </h3>
            <p className="text-gray-500">
              Тун удахгүй энэ хэсэгт шинэ боломжууд нэмэгдэх болно.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
