
const Section = ({titulo, children}) => {
    return (
        <>
        <section>
            <h1>{titulo}</h1>
            <div className="flex px-24">
                {children}
            </div>
        </section>
        </>
    )
}

export default Section