
import { FaStarHalfAlt } from "react-icons/fa";
import { Link } from "react-router";

const Book = ({ singleBook }) => {
  // const data = use(bookPromise);
    // console.log(data)
    
    // console.log(singleBook)

    const {
      bookName,
      bookId,
      image,
      category,
      rating,
      tags,
      yearOfPublishing,
      publisher
    } = singleBook;

  return (
    <Link to={`/bookDetails/${bookId}`}>
      <div className=" card bg-base-100  shadow-sm p-6 border mb-2">
        <figure className="p-5 bg-gray-100 w-2/3 mx-auto">
          <img className="h-[166px]" src={image} alt="Shoes" />
        </figure>
        <div className="card-body">
          <div className="flex justify-center gap-10 ">
            {tags.map((tag, index) => (
              <button key={index} className="bg-green-100 rounded-xl px-2 py-1">
                {tag}
              </button>
            ))}
          </div>

          <h2 className="card-title">
            {bookName}
            <div className="badge badge-secondary"> {yearOfPublishing}</div>
          </h2>
          <p>By : {publisher}</p>
          <div className="border-t-1 border-dashed"></div>
          <div className="card-actions justify-end">
            <div className="badge bg-gray-100">{category}</div>
            <div className="badge  bg-gray-100">
              <FaStarHalfAlt />
              {rating}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Book;