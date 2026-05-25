import { useEffect, useState } from "react";
import { IoChevronBack } from "react-icons/io5";
import { IoMdArrowDown } from "react-icons/io";
import axios from "axios";

const Blog = () => {
  const [data, setData] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  async function fetchData() {
    try {
      setLoading(true);
      const url = "https://qa7.parentune.com/api/blog/blogs/v4/blog?itemId=256";
      const response = await axios.get(url);
      setData(response.data);

      console.log(response.data);
    } catch (error) {
      console.log("Error Occured", error);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    fetchData();
  }, []);
  return (
    <section>
      <header className="w-full flex items-center gap-2 py-3 px-4">
        <button className="flex items-center bg-transparent outline-none border-none justify-center text-[30px] cursor-pointer text-[var(--light-text)] transform translate-x-[-8px]">
          <IoChevronBack />
        </button>

        <h2 className="font-[600] text-[var(--dark-text)] text-[17px]">
          Blogs and Vlogs{" "}
        </h2>
      </header>

      {loading && (
        <div className="flex items-center mt-2 justify-center flex-col gap-3 text-[15px] font-[500]">
          <div className="loader"></div>
          <p>Loading...</p>
        </div>
      )}

      {error && (
        <div className="flex items-center mt-2 justify-center flex-col gap-3 text-[15px] font-[500]">
          <div className="w-[200px] overflow-hidden rounded-[15px] flex items-center justify-center">
            <img
              src="/placeholder.jpg"
              className="h-full w-full object-cover"
              alt="No data found image"
            />
          </div>
          <p>No Data found!!</p>
        </div>
      )}

      {data && (
        <article>
          {/* this is breadcrum  */}
          <div className="text-[14px] font-[500] text-[var(--light-text)] px-4 py-2">
            <span>Home</span>
            <span>&gt;</span>
            <span>Blog</span>
            <span>&gt;</span>
            <span>Blog Name</span>
            <span>&gt;</span>
          </div>

          {/* this is title  of article*/}
          <p className="px-4 font-[600] text-[var(--dark-text)] text-[16px]">
            {data?.title || "No Title Found"}
          </p>

          {/* this is subtitle of article  */}
          <p className="px-4 mt-3 font-[400] text-[14px] text-[var(--medium-text)]">
            As we celebrate World Meningitis Day this month, let me take some
            time
          </p>

          {/* age group section  */}
          <div className="px-4 mt-2 flex items-center justify-between text-[14px] text-[var(--light-text)]">
            <p>Age Group: {data.primaryAgeGroup}</p>
            <p>{data.viewsCount} views</p>
          </div>

          {/* review section  */}
          <div className="w-full px-4 overflow-auto flex items-center gap-3 noscrollbar mt-3">
            {/* review pill   */}
            <div className="rounded-[35px] border border-[var(--light-text)] py-2 px-3 shrink-0 flex items-center gap-2">
              <div className="aspect-square overflow-hidden rounded-[50%] shrink-0 flex items-center justify-center h-[25px]">
                <img
                  src={data.bloggerAvatar}
                  className="h-full w-full object-cover "
                  alt="user-profile"
                />
              </div>

              <div className="flex flex-col">
                <span className="text-[13px] leading-[1.1] font-[600] text-[var(--dark-text)]">
                  Author: Zahira
                </span>
                <span className="text-[var(--light-text)] leading-[1.1] text-[12px]">
                  MSC
                </span>
              </div>
            </div>

            {/* review pill   */}
            <div className="rounded-[35px] border border-[var(--light-text)] py-2 px-3 shrink-0 flex items-center gap-2">
              <div className="aspect-square overflow-hidden rounded-[50%] shrink-0 flex items-center justify-center h-[25px]">
                <img
                  src={data.bloggerAvatar}
                  className="h-full w-full object-cover "
                  alt="user-profile"
                />
              </div>

              <div className="flex flex-col">
                <span className="text-[13px] leading-[1.1] font-[600] text-[var(--dark-text)]">
                  Author: Zahira
                </span>
                <span className="text-[var(--light-text)] leading-[1.1] text-[12px]">
                  MSC
                </span>
              </div>
            </div>

            {/* review pill   */}
            <div className="rounded-[35px] border border-[var(--light-text)] py-2 px-3 shrink-0 flex items-center gap-2">
              <div className="aspect-square overflow-hidden rounded-[50%] shrink-0 flex items-center justify-center h-[25px]">
                <img
                  src={data.bloggerAvatar}
                  className="h-full w-full object-cover "
                  alt="user-profile"
                />
              </div>

              <div className="flex flex-col">
                <span className="text-[13px] leading-[1.1] font-[600] text-[var(--dark-text)]">
                  Author: Zahira
                </span>
                <span className="text-[var(--light-text)] leading-[1.1] text-[12px]">
                  MSC
                </span>
              </div>
            </div>
          </div>

          {/* image card  */}
          <div className="flex flex-col gap-2 mt-3 px-4">
            <div className="flex items-center justify-center rounded-3 w-full oerflow-hidden h-[200px]">
              <img
                src={data.thumbNail}
                className="h-full w-full object-cover"
                alt="Child Image"
              />
            </div>

            <div className="text-[12px] text-[var(--dim-text)] flex items-center justify-between">
              <p>Published: 13/04/24</p>
              <p>Updated: 14/04/25</p>
            </div>
          </div>

          {/* {this is summary} */}

          <div
            className="px-4 mt-3"
            dangerouslySetInnerHTML={{ __html: data.summary }}
          ></div>

          {/* in this article section  */}

          <div className="mx-4 mt-3 rounded-[10px] border-l-[3px] border-[#ffe9d5] py-4 px-3 bg-[#fafafa]">
            <h2 className="text-[var(--dark-text)] font-[600] text-[16px]">
              In This Article{" "}
            </h2>

            <div className="flex flex-col gap-2 mt-3">
              <a
                href="#"
                className="text-[#367e8a] text-[14px] flex items-start gap-2"
              >
                <span className="flex items-center justify-center text-[22px]">
                  <IoMdArrowDown />
                </span>
                <p className="underline">Key Pointers</p>
              </a>
              <a
                href="#"
                className="text-[#367e8a] text-[14px] flex items-start gap-2"
              >
                <span className="flex items-center justify-center text-[22px]">
                  <IoMdArrowDown />
                </span>
                <p className="underline">What is a Moral Pregnancy</p>
              </a>
              <a
                href="#"
                className="text-[#367e8a] text-[14px] flex items-start gap-2"
              >
                <span className="flex items-center justify-center text-[22px]">
                  <IoMdArrowDown />
                </span>
                <p className="underline">
                  What are the risk factors of Moral Pragnancy
                </p>
              </a>
              <a
                href="#"
                className="text-[#367e8a] text-[14px] flex items-start gap-2"
              >
                <span className="flex items-center justify-center text-[22px]">
                  <IoMdArrowDown />
                </span>
                <p className="underline">How is Moral Pragnancy Diagnosed</p>
              </a>
              <a
                href="#"
                className="text-[#367e8a] text-[14px] flex items-start gap-2"
              >
                <span className="flex items-center justify-center text-[22px]">
                  <IoMdArrowDown />
                </span>
                <p className="underline">How is Moral Pragnancy Treated</p>
              </a>
            </div>
          </div>

          {/* {this is description} */}

          <div
            className="px-4 mt-3"
            dangerouslySetInnerHTML={{ __html: data.description }}
          ></div>
        </article>
      )}
    </section>
  );
};

export default Blog;
