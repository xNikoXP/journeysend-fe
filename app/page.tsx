import Image from "next/image";

export default function Home() {
  return (
   <div className="flex flex-row w-[100dvw] justify-center">
      <div className="flex flex-col items-center mr-[5dvw] w-[30%]">
        <div className="text-center">
          <h1 className="text-[1.3em]">Example Title</h1>
          <p className="font-sans">A summary of what is on this page</p>
        </div>
        <div>
          <Image
            src="/1060492-landscape-forest-sunset-lake-nature-reflection-sunrise-evening-morning-river-pine-trees-wilderness-pond-dusk-tree-autumn-mountain-dawn-loch-habitat-natural-environment-.jpg"
            width={1000}
            height={1000}
            alt="Picture of the Author"
          />
        </div>
      </div>
      <div className="flex flex-col items-center w-[30%] m-[0]">
        <h1 className="text-[1.3em] text-center w-[100%]">Recent News</h1>
        <ul className="text-left list-disc w-[80%] font-sans mt-[2dvh]">
          <li>First news</li>
          <li>Second news</li>
          <li>Third News</li>
        </ul>
      </div>
   </div>
  );
}
