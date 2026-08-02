import Title from "./components/Title";

function Slogan() {
  return (
    <div className="flex flex-col items-center gap-6 text-center">
      <Title />
      <p className="mx-auto max-w-[1000px] text-sm leading-7 text-[#6b6e75] sm:text-base">
        Improve speed of service, boost kitchen efficiency, and drive repeat
        business with a restaurant management solution that offers everything
        you need to maximize profits and offer an unparalleled guest experience
        – all in one place.
      </p>
    </div>
  );
}

export default Slogan;
