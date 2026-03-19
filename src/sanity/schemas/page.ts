import { defineType, defineField, defineArrayMember } from "sanity";

export default defineType({
  name: "page",
  title: "Page",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title", maxLength: 96 }, validation: (Rule) => Rule.required() }),
    defineField({ name: "description", title: "Description", type: "text", rows: 2 }),
    defineField({
      name: "pageBuilder",
      title: "Page Builder",
      type: "array",
      of: [
        defineArrayMember({
          name: "heroBlock",
          title: "Hero Block",
          type: "object",
          fields: [
            defineField({ name: "heading", title: "Heading", type: "string" }),
            defineField({ name: "subheading", title: "Subheading", type: "text", rows: 2 }),
            defineField({ name: "backgroundImage", title: "Background Image", type: "image", options: { hotspot: true } }),
            defineField({ name: "ctaText", title: "CTA Button Text", type: "string" }),
            defineField({ name: "ctaUrl", title: "CTA Button URL", type: "string" }),
          ],
        }),
        defineArrayMember({
          name: "textBlock",
          title: "Text Block",
          type: "object",
          fields: [
            defineField({
              name: "content",
              title: "Content",
              type: "array",
              of: [{ type: "block" }, { type: "image", options: { hotspot: true } }],
            }),
          ],
        }),
        defineArrayMember({
          name: "textImageBlock",
          title: "Text + Image Block",
          type: "object",
          fields: [
            defineField({ name: "heading", title: "Heading", type: "string" }),
            defineField({
              name: "content",
              title: "Content",
              type: "array",
              of: [{ type: "block" }],
            }),
            defineField({
              name: "image",
              title: "Image",
              type: "image",
              options: { hotspot: true },
              fields: [defineField({ name: "alt", title: "Alt Text", type: "string" })],
            }),
            defineField({
              name: "imagePosition",
              title: "Image Position",
              type: "string",
              options: { list: ["left", "right"], layout: "radio" },
              initialValue: "right",
            }),
          ],
        }),
        defineArrayMember({
          name: "featureListBlock",
          title: "Feature List Block",
          type: "object",
          fields: [
            defineField({ name: "heading", title: "Heading", type: "string" }),
            defineField({
              name: "features",
              title: "Features",
              type: "array",
              of: [
                defineArrayMember({
                  type: "object",
                  fields: [
                    defineField({ name: "title", title: "Title", type: "string" }),
                    defineField({ name: "description", title: "Description", type: "text", rows: 2 }),
                    defineField({ name: "icon", title: "Icon", type: "string" }),
                  ],
                }),
              ],
            }),
          ],
        }),
        defineArrayMember({
          name: "ctaBlock",
          title: "CTA Block",
          type: "object",
          fields: [
            defineField({ name: "heading", title: "Heading", type: "string" }),
            defineField({ name: "subheading", title: "Subheading", type: "text", rows: 2 }),
            defineField({ name: "buttonText", title: "Button Text", type: "string" }),
            defineField({ name: "buttonUrl", title: "Button URL", type: "string" }),
            defineField({
              name: "backgroundVariant",
              title: "Background Variant",
              type: "string",
              options: { list: ["teal", "white", "accent"], layout: "radio" },
              initialValue: "teal",
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "object",
      fields: [
        defineField({ name: "metaTitle", title: "Meta Title", type: "string" }),
        defineField({ name: "metaDescription", title: "Meta Description", type: "text", rows: 2 }),
        defineField({ name: "ogImage", title: "OG Image", type: "image" }),
      ],
    }),
  ],
});
