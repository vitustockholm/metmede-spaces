import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import Layout from "@/components/Layout";
import { blogPosts } from "./NaujienosPage";

const BlogPostPage = () => {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <Layout>
        <div className="container py-32 text-center">
          <h1 className="text-2xl font-heading">Straipsnis nerastas</h1>
          <Link to="/naujienos" className="text-primary mt-4 inline-block">Grįžti į naujienas</Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <SEOHead
        title={`${post.title} | Metmedė`}
        description={post.excerpt}
        canonical={`https://metmede.lt/naujienos/${post.slug}`}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          author: { "@type": "Organization", name: "UAB Metmedė" },
          publisher: { "@type": "Organization", name: "UAB Metmedė" },
        }}
      />

      <article className="py-32">
        <div className="container max-w-3xl">
          <Link to="/naujienos" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8">
            <ArrowLeft className="h-4 w-4" /> Visos naujienos
          </Link>

          <time className="text-sm text-muted-foreground">{new Date(post.date).toLocaleDateString("lt-LT")}</time>
          <h1 className="text-3xl md:text-4xl font-heading font-semibold text-foreground mt-2 mb-8">{post.title}</h1>

          <img src={post.img} alt={post.title} className="w-full h-80 object-cover mb-10" />

          <div
            className="prose prose-lg max-w-none text-muted-foreground [&_h2]:font-heading [&_h2]:text-foreground [&_h2]:text-2xl [&_h2]:mt-10 [&_h2]:mb-4 [&_h3]:font-heading [&_h3]:text-foreground [&_h3]:text-xl [&_h3]:mt-8 [&_h3]:mb-3 [&_p]:mb-4 [&_p]:leading-relaxed"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>
      </article>
    </Layout>
  );
};

export default BlogPostPage;
