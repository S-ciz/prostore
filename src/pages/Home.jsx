

const Header = ()=>{

    return <nav className="w-full p-2 bg-red-200">

        <header className="wx-auto max-w-7xl">

            <h1>Hello</h1>
            <h1>World</h1>
        </header>
    </nav>
}

const Home = () => {
   <>
   <Header/>
   <div className="p-2 bg-blue w-full"></div>
   </>
}
 
export default Home;