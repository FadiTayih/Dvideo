import React, { Component } from "react";
import DVideo from "../abis/DVideo.json";
import Navbar from "./Navbar";
import Main from "./Main";
import Web3 from "web3";
import axios from "axios";
import "./App.css";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      account: "",
      dvideo: null,
      videos: [],
      loading: true,
      currentHash: null,
      currentTitle: null,
      file: null, // store the actual file object
      uploadMessage: "",
    };
    this.uploadVideo = this.uploadVideo.bind(this);
    this.captureFile = this.captureFile.bind(this);
    this.changeVideo = this.changeVideo.bind(this);
  }

  async componentDidMount() {
    await this.loadWeb3();
    await this.loadBlockchainData();
  }

  async loadWeb3() {
    if (window.ethereum) {
      window.web3 = new Web3(window.ethereum);
      await window.ethereum.enable();
    } else if (window.web3) {
      window.web3 = new Web3(window.web3.currentProvider);
    } else {
      window.alert("Non-Ethereum browser detected. Consider trying MetaMask!");
    }
  }

  async loadBlockchainData() {
    const web3 = window.web3;
    const accounts = await web3.eth.getAccounts();
    this.setState({ account: accounts[0] });

    const networkId = await web3.eth.net.getId();
    const networkData = DVideo.networks[networkId];
    if (networkData) {
      const dvideo = new web3.eth.Contract(DVideo.abi, networkData.address);
      this.setState({ dvideo });

      const videosCount = await dvideo.methods.videoCount().call();
      this.setState({ videosCount });

      const videos = [];
      for (let i = videosCount; i >= 1; i--) {
        const video = await dvideo.methods.videos(i).call();
        videos.push(video);
      }
      this.setState({ videos });

      if (videosCount > 0) {
        const latest = videos[0]; // videos are already newest first
        this.setState({
          currentHash: latest.hash,
          currentTitle: latest.title,
        });
      }
      this.setState({ loading: false });
    } else {
      window.alert("DVideo contract not deployed to detected network.");
    }
  }

  captureFile = (event) => {
    event.preventDefault();
    const file = event.target.files[0];
    this.setState({ file, uploadMessage: "" });
  };

  uploadVideo = async (title) => {
    const { file, dvideo, account } = this.state;
    if (!file) {
      this.setState({ uploadMessage: "Please select a video file." });
      return;
    }

    this.setState({ uploadMessage: "Uploading to IPFS via Pinata..." });

    try {
      const formData = new FormData();
      formData.append("file", file);

      const pinataMetadata = JSON.stringify({ name: title });
      formData.append("pinataMetadata", pinataMetadata);

      const pinataOptions = JSON.stringify({ cidVersion: 1 });
      formData.append("pinataOptions", pinataOptions);

      const res = await axios.post(
        "https://api.pinata.cloud/pinning/pinFileToIPFS",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            pinata_api_key: process.env.REACT_APP_PINATA_API_KEY,
            pinata_secret_api_key: process.env.REACT_APP_PINATA_SECRET_API_KEY,
          },
        },
      );

      const ipfsHash = res.data.IpfsHash;
      this.setState({ uploadMessage: "Confirming on blockchain..." });

      await dvideo.methods.uploadVideo(ipfsHash, title).send({ from: account });

      this.setState({
        uploadMessage: "Video successfully uploaded!",
        file: null,
      });

      // Reload videos
      window.location.reload();
    } catch (error) {
      console.error(error);
      this.setState({ uploadMessage: "Upload failed. Check console." });
    }
  };

  changeVideo = (hash, title) => {
    this.setState({ currentHash: hash, currentTitle: title });
  };

  render() {
    return (
      <div>
        <Navbar account={this.state.account} />
        {this.state.loading ? (
          <div id="loader" className="text-center mt-5">
            <p>Loading...</p>
          </div>
        ) : (
          <Main
            videos={this.state.videos}
            uploadVideo={this.uploadVideo}
            captureFile={this.captureFile}
            changeVideo={this.changeVideo}
            currentHash={this.state.currentHash}
            currentTitle={this.state.currentTitle}
            uploadMessage={this.state.uploadMessage}
            file={this.state.file}
          />
        )}
      </div>
    );
  }
}

export default App;
