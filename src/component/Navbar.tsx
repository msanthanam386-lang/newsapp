import { Link } from "react-router-dom";


function Navbar() {
    return (
        <>
            <div className="container">
                <header className="d-flex justify-content-center py-3">
                    <ul className="nav nav-pills">
                        <li className="nav-item">

                            <Link className="nav-link" to="/">Home</Link>

                        </li>
                        <li className="nav-item">

                            <Link className="nav-link" to="/tesla">Tesla</Link>

                        </li>
                        
                        <li className="nav-item">
                            <Link className="nav-link" to="/topnews">TopNews</Link>
                        </li>
                    </ul>
                </header>
            </div>
        </>
    )

}
export default Navbar