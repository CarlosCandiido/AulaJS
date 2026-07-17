const Button = ({desc, onclick}) => {
    return (
        <>
        <button onClick={onclick} type="button" className="btn">{desc}</button>
        </>
    )
}

export default Button