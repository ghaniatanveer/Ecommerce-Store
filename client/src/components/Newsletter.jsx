export default function Newsletter() {
  return (
    <div className="bg-[#DEE7F2] py-8 px-4 border-t border-[#C8D9EE]">
      <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="text-lg font-semibold text-[#1C1C1C] mb-1">Subscribe on our newsletter</h3>
          <p className="text-[#8B96A5] text-sm">
            Get daily news on upcoming offers from many suppliers all over the world
          </p>
        </div>
        <form className="flex w-full md:w-auto shadow-sm" onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            placeholder="Email"
            className="flex-1 md:w-72 px-4 py-2.5 rounded-l-md border border-[#D4DCE5] bg-white text-sm text-[#1C1C1C] placeholder:text-[#8B96A5] focus:outline-none focus:ring-1 focus:ring-[#0D6EFD]"
          />
          <button
            type="submit"
            className="bg-[#0D6EFD] hover:bg-[#0b5ed7] text-white px-6 py-2.5 rounded-r-md text-sm font-medium whitespace-nowrap"
          >
            Subscribe
          </button>
        </form>
      </div>
    </div>
  );
}
