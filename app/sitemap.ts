import type { MetadataRoute } from "next"

import { getPublishedPosts } from "@/lib/blog"
import { courses, services } from "@/lib/public-offers"
import { listPublishedResources, resourceAudiences } from "@/lib/resources"
import { absoluteUrl } from "@/lib/site-seo"
import { listPublishedShopProducts } from "@/lib/shop"
import { listPublicStudentProjects } from "@/lib/public-student-projects"

export const dynamic = "force-dynamic"

const staticRoutes = [
  "/",
  "/about",
  "/portfolio",
  "/portfolio/content",
  "/courses",
  "/blog",
  "/build",
  "/private-ai-build-coaching",
  "/projects",
  "/resources",
  "/resources/videos",
  "/resources/prompts",
  "/shop",
  "/contact",
  "/privacy-policy",
  "/terms-and-conditions",
  "/affiliate",
  "/affiliate/terms"
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date()
  const [posts, resources, products, studentProjects] = await Promise.all([
    getPublishedPosts(500),
    listPublishedResources({ limit: 500 }),
    listPublishedShopProducts(),
    listPublicStudentProjects(120)
  ])
  const studentProfiles = Array.from(new Map(studentProjects.filter((project) => project.profileSlug && project.enhancedProfilePublished).map((project) => [project.profileSlug, project])).values())

  return [
    ...staticRoutes.map((path) => ({
      url: absoluteUrl(path),
      lastModified: now,
      changeFrequency: path === "/" ? "weekly" as const : "monthly" as const,
      priority: path === "/" ? 1 : 0.7
    })),
    ...courses.map((course) => ({
      url: absoluteUrl(course.href),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.85
    })),
    ...services.map((service) => ({
      url: absoluteUrl(service.href),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.65
    })),
    ...resourceAudiences.map((audience) => ({
      url: absoluteUrl(`/resources/audiences/${audience.key}`),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7
    })),
    ...resources.map((resource) => ({
      url: absoluteUrl(`/resources/${resource.slug}`),
      lastModified: resource.updatedAt || resource.publishedAt || now,
      changeFrequency: "monthly" as const,
      priority: resource.featured ? 0.75 : 0.6
    })),
    ...products.map((product) => ({
      url: absoluteUrl(`/shop/${product.slug}`),
      lastModified: product.updatedAt || product.publishedAt || now,
      changeFrequency: "monthly" as const,
      priority: product.featured ? 0.85 : 0.7
    })),
    ...studentProfiles.map((project) => ({
      url: absoluteUrl(`/projects/${project.profileSlug}`),
      lastModified: project.publishedAt || now,
      changeFrequency: "monthly" as const,
      priority: project.enhancedProfilePublished ? 0.7 : 0.55
    })),
    ...posts.map((post) => ({
      url: absoluteUrl(`/blog/${post.blogSlug}`),
      lastModified: post.updatedAt || post.createdAt,
      changeFrequency: "monthly" as const,
      priority: post.blogFeatured ? 0.8 : 0.6
    }))
  ]
}
