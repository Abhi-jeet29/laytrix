import {Box} from "lucide-react";
import Button from "./Button";
import {useOutletContext} from "react-router";

const Navbar = () => {
    const { isSignedIn, userName, signIn, signOut } = useOutletContext<AuthContext>()
    const handleAuthClick = async () => {
        if(isSignedIn){
            try{
                await signOut();
            }catch (e){
                console.error(`Puter sign out failed: ${e}`);
            }
            return
        }
        try {
            await signIn();
        }catch (e){
            console.error(`Puter sign in failed: ${e}`);
        }
    };
    return (
      <header className="navbar">
        <nav className="inner">
          <div className="left">
            <div className="brand">
              <Box className="logo" />

              <span className="name">Laytrix</span>
            </div>
            <ul className="links">
              <li>
                <a href="#">Products</a>
              </li>
              <li>
                <a href="#">Pricing</a>
              </li>
              <li>
                <a href="#">Community</a>
              </li>
              <li>
                <a href="#">Enterprises</a>
              </li>
            </ul>
          </div>
          <div className="actions">
            {isSignedIn ? (
              <>
                <span className="greetings">
                  {userName ? `Hi, ${userName}` : `Signed In`}
                </span>

                <Button size="sm" onClick={handleAuthClick} className="btn">
                  Log out
                </Button>
              </>
            ) : (
              <>
                <Button onClick={handleAuthClick} size="sm" variant="ghost">
                  Log In
                </Button>
                <a href="#upload" className="cta">
                  Get Started
                </a>
              </>
            )}
          </div>
        </nav>
      </header>
    );
}
export default Navbar