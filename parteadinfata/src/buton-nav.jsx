import 'buton-nav.css'

props={
    text,
    click
}

export default function(props){
    return(
        <button class="nav-button-class" onClick={props.click}>
            {props.text}
        </button>
    )
}