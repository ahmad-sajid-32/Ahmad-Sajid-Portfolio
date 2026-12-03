import type { Payload } from 'payload'

import React from 'react'

/**
 * Branded dashboard header block, rendered above Payload's default
 * collection cards (admin.components.beforeDashboard). All counts
 * and lists are read live from the database through the local API;
 * every query is guarded so a failure degrades to an empty state
 * instead of breaking the dashboard. Styles: .pfdb-* in
 * app/(payload)/admin/custom.css.
 */

type Props = {
  payload: Payload
}

type RecentDoc = { id: number | string; title?: string }

async function safe<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn()
  } catch {
    return fallback
  }
}

export async function AdminDashboard({ payload }: Props) {
  const [projects, posts, technologies, media] = await Promise.all([
    safe(() => payload.count({ collection: 'projects' }), { totalDocs: 0 }),
    safe(() => payload.count({ collection: 'posts' }), { totalDocs: 0 }),
    safe(() => payload.count({ collection: 'technologies' }), { totalDocs: 0 }),
    safe(() => payload.count({ collection: 'media' }), { totalDocs: 0 }),
  ])

  const recentProjects = await safe(
    async () =>
      (
        await payload.find({
          collection: 'projects',
          depth: 0,
          limit: 4,
          sort: '-updatedAt',
        })
      ).docs as RecentDoc[],
    [] as RecentDoc[],
  )
  const recentPosts = await safe(
    async () =>
      (
        await payload.find({
          collection: 'posts',
          depth: 0,
          limit: 3,
          sort: '-updatedAt',
        })
      ).docs as RecentDoc[],
    [] as RecentDoc[],
  )

  const stats = [
    { count: projects.totalDocs, href: '/admin/collections/projects', label: 'Projects' },
    { count: posts.totalDocs, href: '/admin/collections/posts', label: 'Blog posts' },
    { count: technologies.totalDocs, href: '/admin/collections/technologies', label: 'Technologies' },
    { count: media.totalDocs, href: '/admin/collections/media', label: 'Media files' },
  ]

  return (
    <div className="pfdb">
      <div className="pfdb-welcome">
        <div>
          <h2 className="pfdb-welcome-title">
            Welcome back, <em>Ahmad</em>
          </h2>
          <p className="pfdb-welcome-sub">
            <span className="pfdb-dot" />
            ahmad-sajid.vercel.app is live · Search Console verified · sitemap submitted
          </p>
        </div>
        <div className="pfdb-welcome-actions">
          <a className="pfdb-btn" href="https://ahmad-sajid.vercel.app" rel="noreferrer" target="_blank">
            View site ↗
          </a>
          <a className="pfdb-btn pfdb-btn-amber" href="/admin/collections/projects/create">
            + New project
          </a>
        </div>
      </div>

      <div className="pfdb-stats">
        {stats.map((stat) => (
          <a className="pfdb-stat" href={stat.href} key={stat.label}>
            <span className="pfdb-stat-num">{stat.count}</span>
            <span className="pfdb-stat-label">{stat.label}</span>
            <span className="pfdb-stat-go">Manage →</span>
          </a>
        ))}
      </div>

      <div className="pfdb-cols">
        <div className="pfdb-card">
          <h3 className="pfdb-card-title">Recently updated projects</h3>
          {recentProjects.length === 0 ? (
            <p className="pfdb-empty">No projects yet.</p>
          ) : (
            recentProjects.map((project) => (
              <a
                className="pfdb-row"
                href={`/admin/collections/projects/${project.id}`}
                key={project.id}
              >
                <span>{project.title ?? 'Untitled'}</span>
                <span className="pfdb-tag">Edit</span>
              </a>
            ))
          )}
        </div>

        <div className="pfdb-side">
          <div className="pfdb-card">
            <h3 className="pfdb-card-title">Latest posts</h3>
            {recentPosts.length === 0 ? (
              <p className="pfdb-empty">No posts yet.</p>
            ) : (
              recentPosts.map((post) => (
                <a
                  className="pfdb-row"
                  href={`/admin/collections/posts/${post.id}`}
                  key={post.id}
                >
                  <span className="pfdb-row-text">{post.title ?? 'Untitled'}</span>
                </a>
              ))
            )}
          </div>

          <div className="pfdb-card">
            <h3 className="pfdb-card-title">Quick actions</h3>
            <div className="pfdb-qa">
              <a href="/admin/collections/projects/create">
                <b>+</b>New project
              </a>
              <a href="/admin/collections/posts/create">
                <b>+</b>New post
              </a>
              <a href="/admin/collections/media/create">
                <b>↑</b>Upload media
              </a>
              <a href="/admin/globals/socials">
                <b>◎</b>Edit socials
              </a>
            </div>
          </div>

          <div className="pfdb-card">
            <h3 className="pfdb-card-title">Visibility</h3>
            <p className="pfdb-vis-text">
              Search Console verified · sitemap submitted · 21 pages discovered. Impressions and
              clicks live in Search Console — one click, with your Google sign-in.
            </p>
            <div className="pfdb-vis-links">
              <a
                href="https://search.google.com/search-console/performance/search-analytics?resource_id=https%3A%2F%2Fahmad-sajid.vercel.app%2F"
                rel="noreferrer"
                target="_blank"
              >
                Search performance ↗
              </a>
              <a
                href="https://search.google.com/search-console/sitemaps?resource_id=https%3A%2F%2Fahmad-sajid.vercel.app%2F"
                rel="noreferrer"
                target="_blank"
              >
                Sitemap status ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
