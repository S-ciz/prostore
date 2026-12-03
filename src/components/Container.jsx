const Container = ({children}) => {
    return ( <main className="w-full"> 
      
      <section className="mx-auto max-w-5xl"> {children} </section>
    </main> );
}
 
export default Container;