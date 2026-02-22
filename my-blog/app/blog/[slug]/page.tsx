type BlogPostProps = {
  params: Promise<{ slug: string }>;
};

export default async function BlogPost({ params }: BlogPostProps) {
  const { slug } = await params;

  return (
    <div style={{ padding: "40px" }}>
      <h1>{slug.replace(/-/g, " ")}</h1>
      <p>This is the blog post content for "{slug}".</p>
    </div>
  );
}
