import React, { Component } from "react";
import Identicon from "identicon.js";
import logo from "../dvideo.png";

class Navbar extends Component {
  render() {
    const { account } = this.props;
    return (
      <nav className="navbar navbar-dark bg-dark fixed-top shadow-sm">
        <a
          className="navbar-brand d-flex align-items-center"
          href="http://www.dappuniversity.com/bootcamp"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={logo} width="30" height="30" alt="logo" className="mr-2" />
          <span className="brand-text">DVide0</span>
        </a>
        <ul className="navbar-nav ml-auto">
          <li className="nav-item d-flex align-items-center">
            <small className="text-light mr-2 d-none d-sm-block">
              {account ? `${account.slice(0, 6)}...${account.slice(-4)}` : ""}
            </small>
            {account && (
              <img
                width="30"
                height="30"
                className="identicon"
                src={`data:image/png;base64,${new Identicon(account, 30).toString()}`}
                alt="identicon"
              />
            )}
          </li>
        </ul>
      </nav>
    );
  }
}

export default Navbar;
