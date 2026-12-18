const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-footer-dark text-white text-center py-4 mt-12">
            <p className="text-sm">
                &copy; {currentYear} Movie Watchlist.
            </p>
        </footer>
    );
};

export default Footer;