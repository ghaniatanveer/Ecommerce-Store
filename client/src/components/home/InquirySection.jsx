export default function InquirySection() {
  return (
    <div
      id="inquiry"
      className="relative rounded-md max-w-screen-xl mx-auto my-4 bg-cover bg-center scroll-mt-24"
      style={{ backgroundImage: "url('/images/services/warehouse-background.png')" }}
    >
      <div className="absolute inset-0 bg-black/50 rounded-md" />

      <div className="relative z-10 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-6 p-6 lg:px-10 lg:py-10">
        <div className="text-white lg:max-w-md lg:flex-1">
          <h3 className="text-xl lg:text-2xl font-bold mb-2">
            An easy way to send requests to all suppliers
          </h3>
          <p className="text-sm text-gray-200 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt.
          </p>
        </div>

        <form
          className="bg-white rounded-md p-4 w-full lg:w-[400px] lg:flex-shrink-0 shadow-md"
          onSubmit={(e) => e.preventDefault()}
        >
          <p className="font-semibold text-gray-800 mb-3 text-sm">Send quote to suppliers</p>
          <input
            type="text"
            placeholder="What item you need?"
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm mb-2 focus:outline-none focus:ring-1 focus:ring-brand-500"
          />
          <textarea
            placeholder="Type more details"
            rows={3}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm mb-2 focus:outline-none focus:ring-1 focus:ring-brand-500 resize-none"
          />
          <div className="flex gap-2 mb-3">
            <input
              type="number"
              placeholder="Quantity"
              className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-brand-500"
            />
            <select className="border border-gray-300 rounded px-3 py-2 text-sm bg-white focus:outline-none focus:ring-1 focus:ring-brand-500">
              <option>Pcs</option>
              <option>Kg</option>
            </select>
          </div>
          <button
            type="submit"
            className="w-full bg-brand-600 hover:bg-brand-700 text-white py-2.5 rounded text-sm font-medium"
          >
            Send inquiry
          </button>
        </form>
      </div>
    </div>
  );
}
