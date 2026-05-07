import { audiences } from "../constants";
import Container from "../ui/Container";

const AudienceSelector = () => {
  return (
    <>
      <Container>
        <h1 className="font-modern-negra text-3xl lg:text-5xl text-center p-1 my-15">
          Which category are you in<span className="font-sans">?</span>
        </h1>
        <div className="grid md:grid-cols-3 gap-10">
          {audiences.map((audience) => (
            <div
              key={audience.id}
              className="rounded-2xl hover:shadow-2xl bg-transparent border-2 border-white"
            >
              <img
                src={audience.image}
                className="rounded-2xl"
                alt=""
                srcset=""
              />
              <hr />

              <p className="my-5 text-center">{audience.subheading} ?</p>
              <div className="flex justify-center my-3">
                <button className="rounded-full border-2 border-white hover:bg-white hover:text-black p-2 w-40">
                  {audience.cta}
                </button>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </>
  );
};

export default AudienceSelector;
