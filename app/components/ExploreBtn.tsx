'use client';
import Image from "next/image";

const ExploreBtn = () => {
  return (
    <button type="button" id="explore-btn" className="mt-7 mx-auto" onClick={() => console.log("Clicked!")}>
     <a href="#events">
        ExploreBTN
        <Image src="/icons/arrow-down.svg" alt="Arrow Down" width={20} height={20} />
    </a>
    </button>
  );
}
export default ExploreBtn;