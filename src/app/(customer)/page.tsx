import Image from "next/image";
import { servicesFakeData } from "../data/services_fakedata";
import Header from "../components/layout/customer/Header";
import Banner from "../components/layout/customer/Banner";
import HomeService from "../components/layout/customer/HomeService";
import SalonList from "../components/layout/customer/SalonList";

const HomePage = () => {
  return (
    <div className="space-y-20">
      <section>
        <div className="relative">
          <Header />
          <Banner />
        </div>
      </section>

      <section className="space-y-10 lg:space-y-0 lg:flex items-start gap-5 px-20">
        <div className="w-full lg:w-1/2">
          <div className="pb-9">
            <h5 className="text-2xl font-semibold pb-2">
              Các dịch vụ Kingree Salon
            </h5>
            <p className="text-md text-primary">
              Mọi dịch vụ đều được thực hiện theo quy trình chuẩn quốc tế
            </p>
          </div>
          <div className="flex flex-wrap gap-5 items-center">
            {servicesFakeData.map((item, index) => (
              <HomeService
                id={item.id}
                image={item.image}
                name={item.name}
                key={index}
              />
            ))}
          </div>
        </div>

        <div className="w-full lg:w-1/2 grid gap-3 grid-cols-2 grid-rows-12 h-[45vh] md:h-[90vh]">
          <div className="row-span-7">
            <Image
              className="w-full h-full rounded-md object-cover"
              alt=""
              src="https://images.pexels.com/photos/32329615/pexels-photo-32329615.jpeg"
              width={500}
              height={500}
            />
          </div>

          <div className="row-span-5">
            <Image
              className="w-full h-full rounded-md object-cover"
              alt=""
              src="https://images.pexels.com/photos/17665771/pexels-photo-17665771.jpeg"
              width={500}
              height={500}
            />
          </div>

          <div className="row-span-7">
            <Image
              className="w-full h-full rounded-md object-cover"
              alt=""
              src="https://images.pexels.com/photos/5240820/pexels-photo-5240820.jpeg"
              width={500}
              height={500}
            />
          </div>

          <div className="row-span-5">
            <Image
              className="w-full h-full rounded-md object-cover"
              alt=""
              src="https://images.pexels.com/photos/7755238/pexels-photo-7755238.jpeg"
              width={500}
              height={500}
            />
          </div>
        </div>
      </section>

      <section className="px-20">
        <div className="text-center pb-10">
          <h1 className="text-2xl font-bold pb-2">
            Chuỗi Salon được ưa chuộng
          </h1>
          <p className="text-md text-primary">
            Mỗi Salon đều có một phong cách riêng hãy khám phá nhé
          </p>
        </div>

        <SalonList />
      </section>
    </div>
  );
};

export default HomePage;
