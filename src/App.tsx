import {
  ClerkLoaded,
  ClerkLoading,
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
  useUser,
} from '@clerk/clerk-react';

import { RECIPES, TECHNIQUES } from './data/minecraftData';
import { ItemIcon } from './components/ItemIcon';

export default function App() {
  const { user } = useUser();
  const [activeTab, setActiveTab] = useState<'recipes' | 'guides' | 'saved'>('recipes');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [savedIds, setSavedIds] = useState<string[]>([]);

  const toggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredRecipes = RECIPES.filter((recipe) => {
    const matchesSearch =
      recipe.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      recipe.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      categoryFilter === 'All' || recipe.category === categoryFilter;
    const matchesSaved = activeTab !== 'saved' || savedIds.includes(recipe.id);
    return matchesSearch && matchesCategory && matchesSaved;
  });

  const filteredTechniques = TECHNIQUES.filter((tech) => {
    const matchesSearch =
      tech.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tech.summary.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      categoryFilter === 'All' || tech.category === categoryFilter;
    const matchesSaved = activeTab !== 'saved' || savedIds.includes(tech.id);
    return matchesSearch && matchesCategory && matchesSaved;
  });

  const switchTab = (tab: 'recipes' | 'guides' | 'saved') => {
    setActiveTab(tab);
    setCategoryFilter('All');
    setSearchQuery('');
  };

  return (
    <div className="app-wrapper">
      <header className="navbar">
        <div className="brand">
          <h1>MCUtilz</h1>
          <span className="badge">Unofficial Minecraft Guide</span>
        </div>

        <nav className="nav-controls">
          <button
            className={activeTab === 'recipes' ? 'active-tab' : ''}
            onClick={() => switchTab('recipes')}
          >
            Crafting Recipes
          </button>
          <button
            className={activeTab === 'guides' ? 'active-tab' : ''}
            onClick={() => switchTab('guides')}
          >
            Techniques &amp; Guides
          </button>

          <SignedIn>
            <button
              className={activeTab === 'saved' ? 'active-tab' : ''}
              onClick={() => switchTab('saved')}
            >
              Saved ({savedIds.length})
            </button>
            <UserButton />
          </SignedIn>

          <SignedOut>
            <SignInButton mode="modal">
              <button className="primary-btn">Sign In</button>
            </SignInButton>
          </SignedOut>
        <ClerkLoading>
  <button className="primary-btn" disabled>
    Loading Auth...
  </button>
</ClerkLoading>

<ClerkLoaded>
  <SignedIn>
    <button
      className={activeTab === 'saved' ? 'active-tab' : ''}
      onClick={() => switchTab('saved')}
    >
      Saved ({savedIds.length})
    </button>
    <UserButton />
  </SignedIn>

  <SignedOut>
    <SignInButton mode="modal">
      <button className="primary-btn">Sign In</button>
    </SignInButton>
  </SignedOut>
</ClerkLoaded>

        </nav>
      </header>

      <main className="main-content">
        <SignedOut>
          <div className="auth-banner">
            <div>
              <strong>Sign in</strong> to bookmark your favorite crafting recipes and survival techniques.
            </div>
            <SignInButton mode="modal">
              <button className="primary-btn">Log In / Register</button>
            </SignInButton>
          </div>
        </SignedOut>

        <SignedIn>
          <div className="auth-banner">
            <div>
              Welcome back, <strong>{user?.firstName || user?.username || 'Player'}</strong>. Your session is active.
            </div>
          </div>
        </SignedIn>

        <div className="toolbar">
          <input
            type="text"
            className="search-input"
            placeholder="Search recipes, items, or techniques..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />

          {activeTab === 'recipes' && (
            <select
              className="filter-select"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="All">All Recipe Categories</option>
              <option value="Tools">Tools</option>
              <option value="Weapons">Weapons</option>
              <option value="Redstone">Redstone</option>
              <option value="Utility">Utility</option>
              <option value="Survival">Survival</option>
            </select>
          )}

          {activeTab === 'guides' && (
            <select
              className="filter-select"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="All">All Technique Categories</option>
              <option value="Movement">Movement</option>
              <option value="Combat">Combat</option>
              <option value="Mining">Mining</option>
              <option value="Farming">Farming</option>
              <option value="Endgame">Endgame</option>
            </select>
          )}
        </div>

        {(activeTab === 'recipes' || activeTab === 'saved') && (
          <section>
            {activeTab === 'saved' && filteredRecipes.length > 0 && (
              <h2 style={{ marginBottom: '1rem' }}>Saved Recipes</h2>
            )}
            <div className="grid-layout">
              {filteredRecipes.map((recipe) => {
                const uniqueMaterials = Array.from(
                  new Set(recipe.grid.filter((item): item is string => item !== null))
                );

                return (
                  <article key={recipe.id} className="card">
                    <div className="card-header">
                      <h3>{recipe.name}</h3>
                      <span className="tag">{recipe.category}</span>
                    </div>
                    <p className="card-desc">{recipe.description}</p>

                    <div className="crafting-station">
                      <div className="crafting-grid" aria-label="3x3 Crafting Grid">
                        {recipe.grid.map((slot, index) => (
                          <div key={index} className="crafting-slot">
                            {slot && (
                              <>
                                <ItemIcon name={slot} size={32} />
                                <span className="slot-tooltip">{slot}</span>
                              </>
                            )}
                          </div>
                        ))}
                      </div>

                      <div className="craft-arrow" aria-hidden="true">
                        =&gt;
                      </div>

                      <div className="output-slot">
                        <ItemIcon name={recipe.name} size={40} />
                        {recipe.outputCount > 1 && (
                          <span className="output-count">{recipe.outputCount}</span>
                        )}
                        <span className="slot-tooltip">
                          {recipe.outputCount}x {recipe.name}
                        </span>
                      </div>
                    </div>

                    <div className="ingredients-summary">
                      Materials: {uniqueMaterials.join(', ')}
                    </div>

                    <SignedIn>
                      <button onClick={() => toggleSave(recipe.id)}>
                        {savedIds.includes(recipe.id) ? 'Remove Bookmark' : 'Bookmark Recipe'}
                      </button>
                    </SignedIn>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {(activeTab === 'guides' || activeTab === 'saved') && (
          <section style={{ marginTop: activeTab === 'saved' ? '2rem' : '0' }}>
            {activeTab === 'saved' && filteredTechniques.length > 0 && (
              <h2 style={{ marginBottom: '1rem' }}>Saved Techniques</h2>
            )}
            <div className="grid-layout">
              {filteredTechniques.map((tech) => (
                <article key={tech.id} className="card">
                  <div className="card-header">
                    <h3>{tech.title}</h3>
                    <span className="tag">{tech.difficulty}</span>
                  </div>
                  <p className="card-desc">{tech.summary}</p>

                  <ol className="steps-list">
                    {tech.steps.map((step, index) => (
                      <li key={index}>{step}</li>
                    ))}
                  </ol>

                  <SignedIn>
                    <button onClick={() => toggleSave(tech.id)}>
                      {savedIds.includes(tech.id) ? 'Remove Bookmark' : 'Bookmark Guide'}
                    </button>
                  </SignedIn>
                </article>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'saved' &&
          filteredRecipes.length === 0 &&
          filteredTechniques.length === 0 && (
            <p className="card-desc">
              No saved items yet. Browse Crafting Recipes or Techniques and click Bookmark.
            </p>
          )}
      </main>

      <footer className="footer">
        <p>
          <strong>MCUtilz</strong> — Built and maintained by <strong>Shahadah Studios Elite</strong>.
        </p>
        <p>
          Unofficial fan utility site. Not affiliated with or endorsed by Mojang Studios or Microsoft.
        </p>
      </footer>
    </div>
  );
}
