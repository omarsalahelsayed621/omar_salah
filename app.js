function App() {
    const [currentSection, setCurrentSection] = React.useState('home');

    const handleNavigate = (section) => {
        setCurrentSection(section);
        document.getElementById(section).scrollIntoView({ 
            behavior: 'smooth' 
        });
    };

    // Update section based on scroll position
    React.useEffect(() => {
        const handleScroll = () => {
            const sections = ['home', 'about', 'projects', 'contact'];
            for (const section of sections) {
                const element = document.getElementById(section);
                const rect = element.getBoundingClientRect();
                if (rect.top >= 0 && rect.top <= window.innerHeight / 2) {
                    setCurrentSection(section);
                    break;
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div>
            <Scene3D currentSection={currentSection} />
            <Navigation onNavigate={handleNavigate} />
            <Content />
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
