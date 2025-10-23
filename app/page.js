export default function Page() {
  return (
    <main>
      <section className="hero">
        <div className="hero-media" />
        <div className="hero-content">
          <div>
            <div className="badge">Investor-ready Business Model Canvas</div>
            <h2 className="title">Authentic American Smashed Burgers, Crafted in Kerala</h2>
            <p className="tagline">Flavor-first, community-driven brand blending US burger culture with Kerala’s vibrant food scene.</p>
          </div>
          <div className="kpis">
            <div className="kpi"><div className="n">9</div><div className="l">Core blocks</div></div>
            <div className="kpi"><div className="n">1</div><div className="l">Concise page</div></div>
            <div className="kpi"><div className="n">∞</div><div className="l">Growth potential</div></div>
          </div>
        </div>
      </section>

      <div className="grid">
        <div className="card" style={{ gridColumn: "span 4" }}>
          <h3><span className="accent" />Value Propositions</h3>
          <ul>
            <li>Authentic smashed burgers: crispy edges, juicy centers, American-style.</li>
            <li>Premium ingredients: freshly ground patties, quality buns, house sauces.</li>
            <li>Kerala-local twist options without compromising core authenticity.</li>
            <li>Fast, consistent service with transparent kitchen operations.</li>
            <li>Community hub: collabs, pop-ups, and burger club events.</li>
          </ul>
        </div>

        <div className="card" style={{ gridColumn: "span 4" }}>
          <h3><span className="accent" />Customer Segments</h3>
          <ul>
            <li>Urban youth and young professionals in Kochi, Trivandrum, Calicut.</li>
            <li>Students and food explorers seeking premium casual options.</li>
            <li>NRIs and travelers craving authentic American flavors.</li>
            <li>Families looking for quality, hygienic, reliable burger experiences.</li>
          </ul>
        </div>

        <div className="card" style={{ gridColumn: "span 4" }}>
          <h3><span className="accent" />Channels</h3>
          <ul>
            <li>Online ordering: Swiggy, Zomato, and direct website ordering.</li>
            <li>Social marketing: Instagram Reels, TikTok-style shorts, influencers.</li>
            <li>Physical presence: flagship kitchen + kiosks/pop-ups in malls.</li>
            <li>Community: college fests, local markets, food festivals.</li>
          </ul>
        </div>

        <div className="card" style={{ gridColumn: "span 4" }}>
          <h3><span className="accent" />Customer Relationships</h3>
          <ul>
            <li>Loyalty program: points, tiered perks, birthday specials.</li>
            <li>Community building: burger club, limited drops, collab menus.</li>
            <li>Always-on social engagement: polls, behind-the-scenes, UGC.</li>
            <li>Responsive support via WhatsApp/Instagram DMs.</li>
          </ul>
        </div>

        <div className="card" style={{ gridColumn: "span 4" }}>
          <h3><span className="accent" />Revenue Streams</h3>
          <ul>
            <li>Core: burgers (single/double), premium limited editions.</li>
            <li>Adjacents: fries, loaded sides, chicken tenders, sauces.</li>
            <li>Beverages: shakes, craft sodas, iced teas.</li>
            <li>Merch: tees, caps, stickers; gift cards and bundles.</li>
          </ul>
        </div>

        <div className="card" style={{ gridColumn: "span 4" }}>
          <h3><span className="accent" />Key Activities</h3>
          <ul>
            <li>Sourcing: reliable meat, dairy, produce, buns; strict QA.</li>
            <li>Prep: grinding, smashing, searing, assembly SOPs.</li>
            <li>Brand & marketing: content, partnerships, performance ads.</li>
            <li>Ops: training, inventory, delivery coordination, feedback loops.</li>
          </ul>
        </div>

        <div className="card" style={{ gridColumn: "span 4" }}>
          <h3><span className="accent" />Key Resources</h3>
          <ul>
            <li>Kitchen: flattop griddles, smashers, hoods, refrigeration.</li>
            <li>People: trained cooks, service staff, content creators.</li>
            <li>Brand assets: logo, recipes, SOPs, social handles.</li>
            <li>Supplier relations and ordering systems.</li>
          </ul>
        </div>

        <div className="card" style={{ gridColumn: "span 4" }}>
          <h3><span className="accent" />Key Partnerships</h3>
          <ul>
            <li>Local meat and produce suppliers; artisanal bun bakers.</li>
            <li>Delivery partners: Swiggy, Zomato; last-mile logistics.</li>
            <li>Equipment vendors and maintenance services.</li>
            <li>Creators and campus communities for reach amplification.</li>
          </ul>
        </div>

        <div className="card" style={{ gridColumn: "span 4" }}>
          <h3><span className="accent" />Cost Structure</h3>
          <ul>
            <li>COGS: meat, buns, dairy, produce, packaging.</li>
            <li>Fixed: rent/lease, utilities, licenses, insurance.</li>
            <li>Labor: kitchen, service, training.</li>
            <li>Marketing: content, ads, events, influencer fees.</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
