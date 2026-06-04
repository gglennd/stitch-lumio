import { memo } from "react";

const base = import.meta.env.BASE_URL;

const posts = [
  {
    title: "Introducing Lumio Studio Analytics",
    date: "Product Update \u2022 Oct 12",
    image: `${base}/blog-analytics.jpg`,
  },
  {
    title: "The Modern Brand Architecture",
    date: "Insights \u2022 Oct 08",
    image: `${base}/blog-brand-architecture.jpg`,
  },
  {
    title: "Lumio raises Series B to expand AI",
    date: "News \u2022 Sep 24",
    image: `${base}/blog-series-b.jpg`,
  },
];

export const Updates = memo(() => {
  return (
    <section id="updates" className="py-[120px] px-10 max-w-[1728px] mx-auto bg-background scroll-mt-24">
      <div className="flex justify-between items-end mb-12">
        <h2 className="text-[32px] leading-[1.2] font-bold tracking-tight text-foreground">Latest Updates</h2>
        <button className="text-sm font-bold border-b border-foreground text-foreground pb-1 hover:text-[#FF416C] hover:border-[#FF416C] transition-colors" type="button">
          View All
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {posts.map(post => (
          <div key={post.title} className="group cursor-pointer">
            <img
              alt={post.title}
              className="w-full h-[450px] rounded-[40px] mb-6 overflow-hidden shadow-xl border border-white/20 object-cover"
              src={post.image}
              loading="lazy"
            />
            <p className="text-xs text-muted-foreground mb-3">{post.date}</p>
            <h4 className="text-xl font-bold text-foreground transition-colors">
              {post.title}
            </h4>
          </div>
        ))}
      </div>
    </section>
  );
});
