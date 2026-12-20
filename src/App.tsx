import { useEffect, useState } from 'react';
import {
  UserButton,
  useAuth,
  useClerk,
  useUser,
} from '@clerk/react';
import { RECIPES, TECHNIQUES } from './data/minecraftData';
import { ItemIcon } from './components/ItemIcon';
import { CraftingBench } from './components/CraftingBench';

type BiomeTheme = 'overworld' | 'nether' | 'end';

export default function App() {
  const { isLoaded, isSignedIn } = useAuth();
  const { user } = useUser();
  const clerk = useClerk();

 const [activeTab, setActiveTab] = useState<'recipes' | 'bench' | 'guides' | 'portal' | 'saved'>('recipes');
  const [biomeTheme, setBiomeTheme] = useState<BiomeTheme>('overworld');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);

  // Nether Portal Coordinate Linker State
  const [coordMode, setCoordMode] = useState<'toNether' | 'toOverworld'>('toNether');
  const [inputX, setInputX] = useState<string>('0');
  const [inputY, setInputY] = useState<string>('64');
  const [inputZ, setInputZ] = useState<string>('0');
  const [copiedCmd, setCopiedCmd] = useState<boolean>(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', biomeTheme);
  }, [biomeTheme]);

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

  const parsedX = Number(inputX) || 0;
  const parsedY = Number(inputY) || 64;
  const parsedZ = Number(inputZ) || 0;

  const targetX =
    coordMode === 'toNether' ? Math.round(parsedX / 8) : Math.round(parsedX * 8);
  const targetZ =
    coordMode === 'toNether' ? Math.round(parsedZ / 8) : Math.round(parsedZ * 8);
  const targetDimension =
    coordMode === 'toNether' ? 'minecraft:the_nether' : 'minecraft:overworld';
  const tpCommand = `/execute in ${targetDimension} run tp @s ${targetX} ${parsedY} ${targetZ}`;

  const handleCopyCommand = () => {
    navigator.clipboard.writeText(tpCommand);
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 2000);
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

 const switchTab = (tab: 'recipes' | 'bench' | 'guides' | 'portal' | 'saved') => {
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
          <button
            className={activeTab === 'portal' ? 'active-tab' : ''}
            onClick={() => switchTab('portal')}
          >
            Portal Linker
          </button>
<button
  className={activeTab === 'bench' ? 'active-tab' : ''}
  onClick={() => switchTab('bench')}
>
  Craft Bench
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

      <div className="biome-bar">
        <span className="biome-label">Dimension Theme:</span>
        <div className="biome-buttons">
          <button
            className={biomeTheme === 'overworld' ? 'active-tab' : ''}
            onClick={() => setBiomeTheme('overworld')}
          >
            Overworld
          </button>
          <button
            className={biomeTheme === 'nether' ? 'active-tab' : ''}
            onClick={() => setBiomeTheme('nether')}
          >
            Nether
          </button>
          <button
            className={biomeTheme === 'end' ? 'active-tab' : ''}
            onClick={() => setBiomeTheme('end')}
          >
            The End
          </button>
        </div>
      </div>

      <main className="main-content">
       {activeTab === 'bench' && <CraftingBench />}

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

        {activeTab === 'portal' && (
          <section className="portal-section">
            <article className="card portal-card">
              <div className="card-header">
                <h3>Nether Portal Coordinate Linker</h3>
                <span className="tag">1 : 8 Ratio</span>
              </div>
              <p className="card-desc">
                Convert coordinates between the Overworld and the Nether to link portals 1-to-1 without accidental cross-linking.
              </p>

              <div className="portal-mode-switch">
                <button
                  className={coordMode === 'toNether' ? 'active-tab' : ''}
                  onClick={() => setCoordMode('toNether')}
                >
                  Overworld =&gt; Nether (Divide by 8)
                </button>
                <button
                  className={coordMode === 'toOverworld' ? 'active-tab' : ''}
                  onClick={() => setCoordMode('toOverworld')}
                >
                  Nether =&gt; Overworld (Multiply by 8)
                </button>
              </div>

              <div className="coord-inputs-grid">
                <label className="coord-field">
                  <span>{coordMode === 'toNether' ? 'Overworld X' : 'Nether X'}</span>
                  <input
                    type="number"
                    className="search-input"
                    value={inputX}
                    onChange={(e) => setInputX(e.target.value)}
                  />
                </label>

                <label className="coord-field">
                  <span>Y Height (Optional)</span>
                  <input
                    type="number"
                    className="search-input"
                    value={inputY}
                    onChange={(e) => setInputY(e.target.value)}
                  />
                </label>

                <label className="coord-field">
                  <span>{coordMode === 'toNether' ? 'Overworld Z' : 'Nether Z'}</span>
                  <input
                    type="number"
                    className="search-input"
                    value={inputZ}
                    onChange={(e) => setInputZ(e.target.value)}
                  />
                </label>
              </div>

              <div className="portal-result-box">
                <div className="portal-result-header">
                  {coordMode === 'toNether'
                    ? 'Build Your Nether-Side Portal At:'
                    : 'Build Your Overworld-Side Portal At:'}
                </div>
                <div className="portal-coords-display">
                  <span>X: <strong>{targetX}</strong></span>
                  <span>Y: <strong>{parsedY}</strong></span>
                  <span>Z: <strong>{targetZ}</strong></span>
                </div>

                <div className="command-bar">
                  <code>{tpCommand}</code>
                  <button className="primary-btn" onClick={handleCopyCommand}>
                    {copiedCmd ? 'Copied!' : 'Copy Command'}
                  </button>
                </div>
              </div>
            </article>
          </section>
        )}

        {activeTab !== 'portal' && (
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
        )}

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
