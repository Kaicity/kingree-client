import { Star } from "@mui/icons-material";
import { Button } from "@mui/material";
import Image from "next/image";

const SalonCard = () => {
  return (
    <div className="w-64 md:w-80 rounded-4xl shadow-lg bg-white">
      <Image
        width={500}
        height={500}
        alt=""
        src="/images/salon_1.png"
        className="rounded-4xl object-cover pb-2"
      />

      <div className="p-5">
        <div className="flex items-start justify-center pb-4">
          <div className="flex flex-col gap-2 justify-center items-start">
            <h1 className="text-lg font-semibold">Kingree Bến Thành</h1>
            <h3 className="text-md">Khu trung Tâm, TPHCM</h3>

            <div className="flex flex-wrap gap-3 items-center text-text-tag">
              <div className="px-3 flex w-max h-8 rounded-full bg-tag/30 items-center justify-center">
                Nail
              </div>
              <div className="px-3 flex w-max h-8 rounded-full bg-tag/30 items-center justify-center">
                Nail
              </div>
              <div className="px-3 flex w-max h-8 rounded-full bg-tag/30 items-center justify-center">
                Nail
              </div>
              <div className="px-3 flex w-max h-8 rounded-full bg-tag/30 items-center justify-center">
                Nail
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Star sx={{ fontSize: "18px" }} className="text-yellow-700" />
            <h1 className="text-lg text-yellow-700">4.9</h1>
          </div>
        </div>

        <Button
          className="w-full"
          variant="outlined"
          size="large"
          color="primary"
          sx={{ borderRadius: "999px" }}
        >
          Xem chi tiết
        </Button>
      </div>
    </div>
  );
};

export default SalonCard;
