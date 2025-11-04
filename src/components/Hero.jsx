const Hero = () => {
  return (
    <div className="bg-blue-600 min-h-[70vh] flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-4xl mx-auto">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
          Save Together, Thrive Anywhere
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl text-blue-100 mb-8 max-w-2xl mx-auto">
          Join our community of smart savers and achieve your financial goals together. Start your journey towards financial freedom today.
        </p>
        <button className="bg-white text-blue-600 font-semibold py-3 px-8 rounded-lg hover:bg-blue-50 transition-colors duration-300 text-lg shadow-lg">
          Get Started
        </button>
      </div>
    </div>
  );
};

export default Hero;