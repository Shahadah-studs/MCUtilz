import { useEffect, useState } from 'react';
import {
  UserButton,
  useAuth,
  useClerk,
  useUser,
} from '@clerk/react';
import { RECIPES, TECHNIQUES } from './data/minecraftData';
import { ItemIcon } from './components/ItemIcon';

export default function App() {
  const { isLoaded, isSignedIn } = useAuth();
  const { user } = useUser();
  const clerk = useClerk();

  const [activeTab, setActiveTab] = useState<'recipes' | 'guides' | 'saved'>('recipes');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);

  useEffect(() => {
    if (isLoaded && isSignedIn && user) {
      const cloudSaved = user.unsafeMetadata?.savedIds;
      if (Array.isArray(cloudSaved)) {
        setSavedIds(cloudSaved.filter((id): id is string => typeof id === 'string'));
      }
    } else if (isLoaded && !isSignedIn) {
      setSavedIds([]);
    }
  }, [isLoaded, isSignedIn, user]);

  const handleSignIn = () => {
    if (clerk.loaded) {
      clerk.openSignIn();
    } else {
      window.location.href = 'https://accounts.mcutilz.localplayer.dev/sign-in';
    }
  };

  const toggleSave = async (id: string) => {
    if (!user || isSyncing) return;

    const previousIds = savedIds;
    const updatedIds = previousIds.includes(id)
      ? previousIds.filter((item) => item !== id)
      : [...previousIds, id];

    setSavedIds(updatedIds);
    setIsSyncing(true);

    try {
      await user.updateMetadata({
        unsafeMetadata: {
          savedIds: updatedIds,
        },
      });
    } catch (error) {
      console.error('Failed to sync bookmarks:', error);
      setSavedIds(previousIds);
    } finally {
      setIsSyncing(false);
    }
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

          {isLoaded && isSignedIn ? (
            <>
              <button
                className={activeTab === 'saved' ? 'active-tab' : ''}
                onClick={() => switchTab('saved')}
              >
                Saved ({savedIds.length})
              </button>
              <div className="glowstone-frame" title="Player Account">
                <UserButton />
              </div>
            </>
          ) : (
            <button className="primary-btn" onClick={handleSignIn}>
              {isLoaded ? 'Sign In' : 'Loading...'}
            </button>
          )}
        </nav>
      </header>

      <main className="main-content">
        {isLoaded && isSignedIn ? (
          <div className="auth-banner">
            <div>
              Welcome back, <strong>{user?.firstName || user?.username || 'Player'}</strong>.{' '}
              {isSyncing ? 'Syncing bookmarks to cloud...' : 'Your cloud bookmarks are active.'}
            </div>
          </div>
        ) : (
          <div className="auth-banner">
            <div>
              <strong>Sign in</strong> to bookmark your favorite crafting recipes and survival techniques across devices.
            </div>
            <button className="primary-btn" onClick={handleSignIn}>
              Log In / Register
            </button>
          </div>
        )}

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

                    {isLoaded && isSignedIn && (
                      <button
                        className={savedIds.includes(recipe.id) ? 'active-tab' : ''}
                        onClick={() => toggleSave(recipe.id)}
                        disabled={isSyncing}
                      >
                        {savedIds.includes(recipe.id) ? 'Saved (Remove)' : 'Bookmark Recipe'}
                      </button>
                    )}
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

                  {isLoaded && isSignedIn && (
                    <button
                      className={savedIds.includes(tech.id) ? 'active-tab' : ''}
                      onClick={() => toggleSave(tech.id)}
                      disabled={isSyncing}
                    >
                      {savedIds.includes(tech.id) ? 'Saved (Remove)' : 'Bookmark Guide'}
                    </button>
                  )}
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
