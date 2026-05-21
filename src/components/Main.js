import React, { Component } from "react";

class Main extends Component {
  render() {
    const {
      videos,
      uploadVideo,
      captureFile,
      changeVideo,
      currentHash,
      currentTitle,
      uploadMessage,
      file,
    } = this.props;

    return (
      <div className="container-fluid main-container">
        <div className="row">
          {/* Main video player */}
          <div className="col-lg-8 mb-4">
            <div className="video-player-wrapper">
              {currentHash ? (
                <video
                  className="video-player"
                  src={`https://gateway.pinata.cloud/ipfs/${currentHash}`}
                  controls
                  autoPlay
                />
              ) : (
                <div className="no-video">No video selected</div>
              )}
              <h3 className="video-title">
                {currentTitle || "Choose a video"}
              </h3>
            </div>
          </div>

          {/* Sidebar – Upload & Video list */}
          <div className="col-lg-4">
            <div className="upload-card">
              <h5 className="text-center mb-3">📤 Share a Video</h5>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const title = e.target.videoTitle.value;
                  uploadVideo(title);
                  e.target.reset();
                }}
              >
                <div className="form-group">
                  <input
                    type="file"
                    accept=".mp4,.mkv,.ogg,.wmv"
                    onChange={captureFile}
                    className="form-control-file"
                  />
                </div>
                <div className="form-group">
                  <input
                    id="videoTitle"
                    type="text"
                    name="videoTitle"
                    className="form-control"
                    placeholder="Video title..."
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary btn-block">
                  Upload to IPFS & Blockchain
                </button>
                {uploadMessage && (
                  <p className="upload-message mt-2">{uploadMessage}</p>
                )}
                {file && (
                  <small className="text-muted">Selected: {file.name}</small>
                )}
              </form>
            </div>

            <div className="video-list-container mt-4">
              <h5 className="mb-3">🎬 Recent Videos</h5>
              {videos.length === 0 ? (
                <p className="text-muted">No videos uploaded yet.</p>
              ) : (
                videos.map((video, key) => (
                  <div
                    className="card video-card mb-3"
                    key={key}
                    onClick={() => changeVideo(video.hash, video.title)}
                  >
                    <div className="card-body p-2">
                      <video
                        className="thumbnail"
                        src={`https://gateway.pinata.cloud/ipfs/${video.hash}`}
                        muted
                      />
                      <p className="card-text video-item-title">
                        {video.title}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default Main;
