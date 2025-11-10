export default function Header() {
    return (
        <header style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <img
                height={200}
                width={200}
                className="fit-picture"
                src="../../../../dist/logo.png"
                alt="Justice scale with a gun on one side and money on the other with the text Poverty & Crime in Montreal"
            />  
            <div>
                <h1>Poverty & Crime in Montreal</h1>  
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                    Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. 
                    Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. 
                    Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                </p>
            </div>
        </header>  
    );
}
