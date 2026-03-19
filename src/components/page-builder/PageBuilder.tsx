import { PortableText } from "@portabletext/react";
import type { TypedObject } from "@portabletext/types";
import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/lib/sanity/image";

interface HeroBlockProps {
  _type: "heroBlock";
  heading?: string;
  subheading?: string;
  backgroundImage?: { asset: object };
  ctaText?: string;
  ctaUrl?: string;
}

interface TextBlockProps {
  _type: "textBlock";
  content?: TypedObject[];
}

interface TextImageBlockProps {
  _type: "textImageBlock";
  heading?: string;
  content?: TypedObject[];
  image?: { asset: object; alt?: string };
  imagePosition?: "left" | "right";
}

interface FeatureListBlockProps {
  _type: "featureListBlock";
  heading?: string;
  features?: { title: string; description: string; icon?: string }[];
}

interface CTABlockProps {
  _type: "ctaBlock";
  heading?: string;
  subheading?: string;
  buttonText?: string;
  buttonUrl?: string;
  backgroundVariant?: "teal" | "white" | "accent";
}

type Block = HeroBlockProps | TextBlockProps | TextImageBlockProps | FeatureListBlockProps | CTABlockProps;

function HeroBlock({ heading, subheading, backgroundImage, ctaText, ctaUrl }: HeroBlockProps) {
  return (
    <section className="py-8">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="relative min-h-96 flex items-end overflow-hidden rounded-sm">
          {backgroundImage?.asset && (
            <>
              <Image src={urlFor(backgroundImage).width(1200).height(500).url()} alt="" fill className="object-cover" />
              <div className="absolute inset-0 bg-black/40" />
            </>
          )}
          <div className="relative z-10 px-8 py-12 text-white">
            {heading && <h1 className="text-4xl md:text-5xl font-light mb-4">{heading}</h1>}
            {subheading && <p className="text-lg md:text-xl mb-8 text-white/90">{subheading}</p>}
            {ctaText && ctaUrl && (
              <Link href={ctaUrl} className="btn-primary">{ctaText}</Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function TextBlock({ content }: TextBlockProps) {
  return (
    <section className="py-12">
      <div className="mx-auto max-w-[800px] px-4 sm:px-6">
        {content && (
          <div className="prose prose-lg max-w-none prose-headings:text-text-primary prose-p:text-text-body prose-a:text-teal">
            <PortableText value={content} />
          </div>
        )}
      </div>
    </section>
  );
}

function TextImageBlock({ heading, content, image, imagePosition = "right" }: TextImageBlockProps) {
  return (
    <section className="py-12">
      <div className={`mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-10 items-center ${imagePosition === "left" ? "md:[&>*:first-child]:order-2" : ""}`}>
        <div>
          {heading && <h2 className="text-3xl font-light text-text-primary mb-6">{heading}</h2>}
          {content && (
            <div className="prose max-w-none prose-p:text-text-body prose-a:text-teal">
              <PortableText value={content} />
            </div>
          )}
        </div>
        {image?.asset && (
          <div className="relative aspect-[4/3]">
            <Image src={urlFor(image).width(800).height(600).url()} alt={image.alt || ""} fill className="object-cover rounded-sm" />
          </div>
        )}
      </div>
    </section>
  );
}

function FeatureListBlock({ heading, features }: FeatureListBlockProps) {
  return (
    <section className="py-12 bg-brand-accent">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {heading && <h2 className="section-heading mb-10">{heading}</h2>}
        {features && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <div key={i} className="bg-white p-6 rounded shadow-sm">
                <h3 className="text-text-primary font-semibold mb-2">{feature.title}</h3>
                <p className="text-text-body text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function CTABlock({ heading, subheading, buttonText, buttonUrl, backgroundVariant = "teal" }: CTABlockProps) {
  const bg = backgroundVariant === "teal" ? "bg-teal" : backgroundVariant === "accent" ? "bg-brand-accent" : "bg-white";
  const textColor = backgroundVariant === "teal" ? "text-white" : "text-text-primary";
  return (
    <section className={`py-16 ${bg}`}>
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 text-center">
        {heading && <h2 className={`text-3xl font-light mb-4 ${textColor}`}>{heading}</h2>}
        {subheading && <p className={`text-lg mb-8 ${backgroundVariant === "teal" ? "text-white/90" : "text-text-body"}`}>{subheading}</p>}
        {buttonText && buttonUrl && (
          <Link href={buttonUrl} className={backgroundVariant === "teal" ? "btn-outline-white" : "btn-primary"}>
            {buttonText}
          </Link>
        )}
      </div>
    </section>
  );
}

const BLOCK_MAP = {
  heroBlock: HeroBlock,
  textBlock: TextBlock,
  textImageBlock: TextImageBlock,
  featureListBlock: FeatureListBlock,
  ctaBlock: CTABlock,
};

export default function PageBuilder({ blocks }: { blocks: Block[] }) {
  if (!blocks?.length) return null;
  return (
    <>
      {blocks.map((block, i) => {
        const Component = BLOCK_MAP[block._type] as React.ComponentType<Block>;
        if (!Component) return null;
        return <Component key={i} {...block} />;
      })}
    </>
  );
}
