import Image from "next/image";

type VehicleGalleryProps = {
  name: string;
  images: string[];
};

export function VehicleGallery({ name, images }: VehicleGalleryProps) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {images.map((image, index) => (
        <div
          className="relative aspect-[16/10] overflow-hidden rounded-[12px] bg-ash"
          key={`${image}-${index}`}
        >
          <Image
            alt={`${name} gallery image ${index + 1}`}
            className="object-cover"
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            src={image}
          />
        </div>
      ))}
    </div>
  );
}
