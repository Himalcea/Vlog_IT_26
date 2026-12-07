import logoalb from './assets/logo.png'
import './header.css'

export default function header(){
    return(
    <div class="nav-container">
        <div class="logo-it">
            <p>Vlog</p>
            <img class="logoalb" src={logoalb} />
        </div>
        <div class="butoane-nav">

        </div>
    </div>
    )
}