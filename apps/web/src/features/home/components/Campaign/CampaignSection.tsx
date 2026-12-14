
import { campaignConfig } from "./campaign.config";
import CampaignContent from "./CampaignContent";

export default function CampaignSection() {
  const {
    mediaType,
    image,
    video,
    heading,
    description,
    buttonText,
    buttonLink,
  } = campaignConfig;

  return (
    <section className="relative w-full h-svh overflow-hidden">

      {/* Background Media */}

      {mediaType === "image" ? (
        <img
          src={image}
          alt="MEILM Campaign"
          className="absolute inset-0 w-full h-full object-cover"
        />
      ) : (
        <video
          src={video}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}

      {/* Overlay */}

      <div className="absolute inset-0 bg-black/20" />

      {/* Content */}

      <div className="absolute inset-0 flex items-center justify-center">
        <CampaignContent
          heading={heading}
          description={description}
          buttonText={buttonText}
          buttonLink={buttonLink}
        />
      </div>

    </section>
  );
}
