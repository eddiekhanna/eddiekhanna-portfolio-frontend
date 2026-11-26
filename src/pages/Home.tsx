import { Link } from 'react-router-dom';

const external = { target: '_blank', rel: 'noopener noreferrer' };

const Home = () => (
  <div className="home">
    <nav className="home-nav">
      <Link to="/writing">Writing</Link>
      <Link to="/reading">Reading</Link>
      <Link to="/working">Working</Link>
    </nav>

    <h1 className="home-title">this is it.</h1>

    <footer className="home-intro">
      <p>
        I am studying Computer Science, Philosophy, and Film at Vanderbilt University. In my free
        time I like to write and{' '}
        <a href="https://undocumentedopinions.com" {...external}>hangout with my friends</a>. Above all I am human.
      </p>
      <p>
        <a href="mailto:eddieakhanna@gmail.com">eddieakhanna@gmail.com</a>
      </p>
    </footer>
  </div>
);

export default Home;
