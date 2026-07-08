import React from 'react';
import './App.css';

class App extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      person: {
        fullName: 'Ada Lovelace',
        bio:
          'Mathematician and writer, known for her work on Charles Babbage\'s ' +
          'proposed mechanical general-purpose computer, the Analytical Engine.',
        imgSrc: 'https://upload.wikimedia.org/wikipedia/commons/8/8a/Ada_Lovelace_portrait.jpg',
        profession: 'Mathematician & Writer',
      },
      show: false,
      secondsElapsed: 0,
    };

    this.toggleShow = this.toggleShow.bind(this);
  }

  // Lifecycle method: runs once, right after the component is mounted.
  componentDidMount() {
    this.mountedAt = Date.now();

    // Tick every second so we can display how long this component has been mounted.
    this.intervalId = setInterval(() => {
      this.setState({
        secondsElapsed: Math.floor((Date.now() - this.mountedAt) / 1000),
      });
    }, 1000);
  }

  // Lifecycle method: runs right before the component is unmounted/destroyed.
  componentWillUnmount() {
    clearInterval(this.intervalId);
  }

  toggleShow() {
    this.setState((prevState) => ({ show: !prevState.show }));
  }

  formatDuration(totalSeconds) {
    const hrs = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
    const mins = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
    const secs = String(totalSeconds % 60).padStart(2, '0');
    return `${hrs}:${mins}:${secs}`;
  }

  render() {
    const { person, show, secondsElapsed } = this.state;

    return (
      <div className="app">
        <header className="app__header">
          <h1>Person Profile</h1>
          <p className="app__timer">
            Time since mounted: <span>{this.formatDuration(secondsElapsed)}</span>
          </p>
        </header>

        <button className="app__toggle-btn" onClick={this.toggleShow}>
          {show ? 'Hide Profile' : 'Show Profile'}
        </button>

        {show && (
          <div className="profile-card">
            <img
              className="profile-card__img"
              src={person.imgSrc}
              alt={person.fullName}
            />
            <h2 className="profile-card__name">{person.fullName}</h2>
            <p className="profile-card__profession">{person.profession}</p>
            <p className="profile-card__bio">{person.bio}</p>
          </div>
        )}
      </div>
    );
  }
}

export default App;