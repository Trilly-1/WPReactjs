import logo from './assets/img.jpg.jpg'
function Header(){

    return(
        <header>
            <h1>My First React WebPage</h1>
            <nav>
                <img src={logo} alt="LOGO" className='logo' />
                <ul>
                    <li><a href="#">Home</a></li>
                    <li><a href="#">About</a></li>
                    <li><a href="#">Services</a></li>
                    <li><a href="#">Contact</a></li>
                </ul>
            </nav>
            <hr />

            <div className="fill">
                <form action="">
                    <div>
                        <label htmlFor="Fname">First Name: </label>
                        <input type="text" name="name" placeholder="Enter your first name"/><br /><br />
                    </div>

                    <div>
                        <label htmlFor="Sname">Second Name: </label>
                        <input type="text" name="name" placeholder="Enter your second name"/><br /><br />
                    </div>
                    <div>
                        <label htmlFor="Email">Email: </label>
                        <input type="text" name="name" placeholder="email@gmail.com"/><br /><br />
                    </div>
                    <div>
                        <label htmlFor="Fname">Password: </label>
                        <input type="password" name="name" placeholder="Enter a strong password"/><br /><br />
                    </div>

                     <button type="submit">Submit</button>
                </form>
            </div>
        </header>

    );

}

export default Header