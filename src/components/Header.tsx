const Header = () => {
    return (
        <header className="bg-header-orange text-white py-4 shadow">
            <div className="container mx-auto px-4 flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <img
                        src="/favicon.jpg"
                        alt="Movie Watchlist logo"
                        className="w-8 h-8 rounded object-cover"
                    />
                    <h1 className="text-xl font-bold tracking-wide">
                        Movie Watchlist
                    </h1>
                </div>
                <span className="text-sm text-orange-100">
                    Personal Movie Tracker
                </span>
            </div>
        </header>
    );
};

export default Header;