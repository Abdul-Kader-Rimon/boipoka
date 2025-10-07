import React from 'react';

import bookimage from '../../assets/books.jpg'

const Banner = () => {
    return (
      <div className="hero lg:bg-base-200 p-4 w-full md:h-[650px] lg:h-[550px] ">
        <div className="hero-content flex-col lg:flex-row-reverse">
          <img src={bookimage} className="lg:max-w-lg rounded-lg shadow-2xl" />
          <div className="md:max-w-xl ">
            <h1 className="text-5xl font-bold">Box Office News!</h1>
            <p className="py-6">
              Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda
              excepturi exercitationem quasi. In deleniti eaque aut repudiandae
              et a id nisi.
            </p>
            <button className="btn btn-primary">Get Started</button>
          </div>
        </div>
      </div>
    );
};

export default Banner;