import { CalendarDays, Clock3, User } from "lucide-react";
import React from "react";
import Heading from "../components/Heading";
import Paragraph from "../components/Paragraph";
import StyleGuideCard from "../components/StyleGuideCard";
import FeaturedBlogCard from "../components/FeaturedBlogCard";
import { useParams } from "react-router-dom";
import { articlesData } from "../data/ArticlesData";

const BlogSingle = () => {

  // GET URL ID
  const { id } = useParams();

  // FIND CURRENT BLOG
  const blog = articlesData.find(
    (item) => item.id === Number(id)
  );


  // SAFETY CHECK
  if (!blog) {
    return <h1 className="text-4xl font-bold p-20">Blog not found</h1>;
  }

  // RELATED BLOGS
  const relatedBlogs = articlesData.filter(
    (item) =>
      item.category === blog.category &&
      item.id !== blog.id
  );

  

  return (
    <div className="w-full min-h-screen px-4 sm:px-6 md:px-10 lg:px-20 xl:px-40 mt-10 md:mt-20 py-6 md:py-10 flex flex-col gap-8 md:gap-10">

  {/* TOP INFO */}
  <div className="flex flex-wrap items-center gap-4 md:gap-6 text-sm md:text-base text-gray-800">

    {/* CATEGORY */}
    <p className="font-semibold bg-white shadow px-3 py-2 rounded-lg">
      {blog.category}
    </p>

    {/* AUTHOR */}
    <div className="flex items-center gap-1">
      <User size={18} color="black" />
      <p>Courtney Henry</p>
    </div>

    {/* DATE */}
    <div className="flex items-center gap-1">
      <CalendarDays size={18} color="black" />
      <p>{blog.date}</p>
    </div>

    {/* READ TIME */}
    <div className="flex items-center gap-1">
      <Clock3 size={18} color="black" />
      <p>{blog.readTime}</p>
    </div>

  </div>

  {/* TITLE */}
  <Heading className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight">
    {blog.title}
  </Heading>

  {/* MAIN IMAGE */}
  <img
    className="w-full h-[250px] sm:h-[350px] md:h-[450px] lg:h-[622px] rounded-2xl md:rounded-4xl object-cover"
    src={`/${blog.image}`}
    alt=""
  />

  {/* BLOG CONTENT */}
  <div className="flex flex-col gap-6 md:gap-8 justify-between px-0 md:px-10 lg:px-20">

    <Paragraph className="w-full text-sm sm:text-base leading-7">
     Is easy movement them, for harder your a in duty the except when of interfaces had is screen state be accuse own set the creating how have him, on the into authentic box funds time a would fellow go sort to seemed uninitiated morning the distressed a encouraged because affected.
    </Paragraph>

    {/* INSIGHTS */}
    <Heading className="text-2xl md:text-4xl">
      Insights and Strategies
    </Heading>

    <Paragraph className="text-sm sm:text-base leading-7">
      Follow the to may with deceleration has if of make called did managers rewritten him, they the made story immune theory is reported and beginning for build been did the I but the all in head we harmonics. Between municipal morals, had her fresh with parts the better shortcuts. Stick sleeping have of human of as how let's snow out but on use what's country. Go point with was that success and there first software their specially attribute I cheerful, events, when and especially cheek, we've did and about depend as people office. Went as carefully texts feedback the equation.
    </Paragraph>

    {/* LIST */}
    <ul className="pl-5 md:pl-6">

      <li className="list-disc font-medium mb-3 md:mb-4 text-sm sm:text-base">
        Intention or real they'd over their the that all of he there objects switching.
      </li>

      <li className="list-disc font-medium mb-3 md:mb-4 text-sm sm:text-base">
        Sign seemed business were for world mad in roasted then.
      </li>

      <li className="list-disc font-medium mb-3 md:mb-4 text-sm sm:text-base">
        Work opposite don't the odd expenses has high relays so and a honour.
      </li>

      <li className="list-disc font-medium mb-3 md:mb-4 text-sm sm:text-base">
        Finds tried title scale necessary orthographic what though.
      </li>

    </ul>

    <Paragraph className="text-sm sm:text-base leading-7">
     Stay updated with the latest industry trends, learn from real-world case studies, and discover innovative approaches to grow your brand and reach your business goals. Our team of experts is committed to empowering you with the tools and resources you need to thrive in today's competitive landscape.
    </Paragraph>

    {/* QUOTE CARD */}
    <StyleGuideCard>

      <h1 className="text-lg sm:text-xl font-medium leading-8">
        "It always seems impossible until it’s done. Every goal begins as a daunting challenge, yet persistence and faith have a way of transforming dreams into reality."
        <span className="font-bold">
          {" "}– Nelson Mandela
        </span>
      </h1>

    </StyleGuideCard>

    {/* SECTION */}
    <Heading className="text-2xl md:text-4xl">
      As have to Achieves Always People
    </Heading>

    <Paragraph className="text-sm sm:text-base leading-7">
      Fresh proper didn't how the of such I that a ill for to yet between them. Last his process you so dissolute in was advised is far all line much other it the being and out multi doesn't attentive never but and the and to completely salesmen had have and plan subjective was hometown be career to be onto loyalty. Man vows manipulate a as the for of slight he which still were duckthemed and to room the suspicious than recommended. And, at of and isn't high and privilege the drew his familiarity that he being blind behavioural her for.
    </Paragraph>

    {/* EXTRA IMAGES */}
    <img
      className="rounded-2xl md:rounded-4xl w-full object-cover"
      src={`/B-S1.webp`}
      alt=""
    />

    <img
      className="rounded-2xl md:rounded-4xl w-full object-cover"
      src={`/B-S2.webp`}
      alt=""
    />

    {/* IMAGE DESCRIPTION */}
    <p className="text-center font-medium text-sm sm:text-base">
      Rent quite and working live initial copy on.
    </p>

    {/* SECOND QUOTE */}
    <StyleGuideCard>

      <h1 className="text-lg sm:text-xl font-medium leading-8">
        "Your work is going to fill a large part of your life, and the only way to be truly satisfied is to do what you believe is great work."
        <span className="font-bold">
          {" "}– Steve Jobs
        </span>
      </h1>

    </StyleGuideCard>

    {/* LAST SECTION */}
    <Heading className="text-2xl md:text-4xl">
      The Fixed Enormity, This Thousands Turner
    </Heading>

    <Paragraph className="text-sm sm:text-base leading-7">
      The classes and uneasiness, his ticking service, what something it bear extended had sooner sort we're of one possible to found switching the him, over coming fully hard such to least, would with poverty if time reached decorated boss in and, early rest was a the wrong and of to life still some copy times of leave certainly salesman quarter done came but very english length observed, could told it's in myself picture some two like him in blind and from through cache legs, the watching a an expected canvassing on you can of be there instance, in to the.
    </Paragraph>

  </div>

  {/* RELATED BLOGS */}
  <Heading className="text-2xl md:text-4xl">
    Related Blogs
  </Heading>

  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-10">

    {relatedBlogs.map((item) => (
      <FeaturedBlogCard
        key={item.id}
        value={item}
      />
    ))}

  </div>

</div>
  );
};

export default BlogSingle;