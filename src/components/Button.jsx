function Button({count, onClick}){
    return(
        <button onClick={onClick}>Haz hecho {count}clicks</button>
    )
}
export default Button
