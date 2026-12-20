import { useMemo, useState } from 'react';
import { RECIPES, Recipe } from '../data/minecraftData';
import { ItemIcon } from './ItemIcon';

// Normalizes a 3x3 grid by trimming empty outer rows/columns so smaller recipes
// (like 1x2 Torch or 2x2 Crafting Table) work anywhere on the 3x3 table.
function trimGrid(grid: (string | null)[]): { rows: number; cols: number; cells: (string | null)[] } {
  let minR = 3, maxR = -1, minC = 3, maxC = -1;
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      if (grid[r * 3 + c] !== null) {
        if (r < minR) minR = r;
        if (r > maxR) maxR = r;
        if (c < minC) minC = c;
        if (c > maxC) maxC = c;
      }
    }
  }
  if (maxR === -1) return { rows: 0, cols: 0, cells: [] };
  const cells: (string | null)[] = [];
  for (let r = minR; r <= maxR; r++) {
    for (let c = minC; c <= maxC; c++) {
      cells.push(grid[r * 3 + c]);
    }
  }
  return { rows: maxR - minR + 1, cols: maxC - minC + 1, cells };
}

function gridsMatch(playerGrid: (string | null)[], recipeGrid: (string | null)[]): boolean {
  const a = trimGrid(playerGrid);
  const b = trimGrid(recipeGrid);
  if (a.rows === 0 || a.rows !== b.rows || a.cols !== b.cols) return false;
  return a.cells.every((val, idx) => val === b.cells[idx]);
}

export function CraftingBench() {
  const [board, setBoard] = useState<(string | null)[]>(Array(9).fill(null));
  const [selectedMaterial, setSelectedMaterial] = useState<string>('Planks');
  const [paletteSearch, setPaletteSearch] = useState<string>('');
  const [craftedHistory, setCraftedHistory] = useState<{ name: string; count: number }[]>([]);

  // Extract every unique ingredient used across all recipes for the player's inventory palette
  const allMaterials = useMemo(() => {
    const set = new Set<string>();
    RECIPES.forEach((r) => {
      r.grid.forEach((item) => {
        if (item) set.add(item);
      });
    });
    return Array.from(set).sort();
  }, []);

  const filteredMaterials = allMaterials.filter((mat) =>
    mat.toLowerCase().includes(paletteSearch.toLowerCase())
  );

  // Check if the current 3x3 board matches any recipe
  const matchedRecipe: Recipe | undefined = useMemo(() => {
    return RECIPES.find((recipe) => gridsMatch(board, recipe.grid));
  }, [board]);

  const handleSlotClick = (index: number) => {
    setBoard((prev) => {
      const next = [...prev];
      next[index] = next[index] === selectedMaterial ? null : selectedMaterial;
      return next;
    });
  };

  const handleSlotRightClick = (e: React.MouseEvent, index: number) => {
    e.preventDefault();
    setBoard((prev) => {
      const next = [...prev];
      next[index] = null;
      return next;
    });
  };

  const handleCraftClaim = () => {
    if (!matchedRecipe) return;
    setCraftedHistory((prev) => {
      const existing = prev.find((i) => i.name === matchedRecipe.name);
      if (existing) {
        return prev.map((i) =>
          i.name === matchedRecipe.name
            ? { ...i, count: i.count + matchedRecipe.outputCount }
            : i
        );
      }
      return [{ name: matchedRecipe.name, count: matchedRecipe.outputCount }, ...prev];
    });
    setBoard(Array(9).fill(null));
  };

  const loadRecipeIntoBench = (recipe: Recipe) => {
    setBoard([...recipe.grid]);
  };

  return (
    <section className="bench-wrapper">
      <article className="card">
        <div className="card-header">
          <h3>Interactive 3x3 Crafting Table</h3>
          <span className="tag">Live Simulator</span>
        </div>
        <p className="card-desc">
          Pick an ingredient from the material palette below, then click slots on the 3x3 grid to place or remove items. Click the output slot to craft!
        </p>

        <div className="bench-workspace">
          {/* Live 3x3 Table */}
          <div className="crafting-station bench-station">
            <div className="crafting-grid" aria-label="Interactive 3x3 Grid">
              {board.map((slot, index) => (
                <button
                  key={index}
                  type="button"
                  className="crafting-slot bench-slot-btn"
                  onClick={() => handleSlotClick(index)}
                  onContextMenu={(e) => handleSlotRightClick(e, index)}
                  title={slot ? `${slot} (Click to swap, Right-click to clear)` : `Place ${selectedMaterial}`}
                >
                  {slot && (
                    <>
                      <ItemIcon name={slot} size={32} />
                      <span className="slot-tooltip">{slot}</span>
                    </>
                  )}
                </button>
              ))}
            </div>

            <div className="craft-arrow" aria-hidden="true">
              =&gt;
            </div>

            <button
              type="button"
              className={`output-slot bench-output-btn ${matchedRecipe ? 'ready-to-craft' : ''}`}
              onClick={handleCraftClaim}
              disabled={!matchedRecipe}
              title={matchedRecipe ? `Click to craft ${matchedRecipe.outputCount}x ${matchedRecipe.name}` : 'No matching recipe'}
            >
              {matchedRecipe && (
                <>
                  <ItemIcon name={matchedRecipe.name} size={42} />
                  {matchedRecipe.outputCount > 1 && (
                    <span className="output-count">{matchedRecipe.outputCount}</span>
                  )}
                  <span className="slot-tooltip">
                    Craft {matchedRecipe.outputCount}x {matchedRecipe.name}
                  </span>
                </>
              )}
            </button>
          </div>

          {/* Status & Controls */}
          <div className="bench-status">
            <div>
              Active Brush: <strong>{selectedMaterial}</strong>
            </div>
            <div>
              Result:{' '}
              <strong>
                {matchedRecipe
                  ? `${matchedRecipe.outputCount}x ${matchedRecipe.name} (Click output slot!)`
                  : 'Place a valid pattern'}
              </strong>
            </div>
            <div className="bench-actions">
              <button type="button" onClick={() => setBoard(Array(9).fill(null))}>
                Clear Grid
              </button>
              <select
                className="filter-select"
                value=""
                onChange={(e) => {
                  const found = RECIPES.find((r) => r.id === e.target.value);
                  if (found) loadRecipeIntoBench(found);
                }}
              >
                <option value="" disabled>
                  Auto-Fill Recipe Blueprint...
                </option>
                {RECIPES.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name} ({r.category})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Material Palette */}
        <div className="palette-box">
          <div className="palette-header">
            <strong>Material Inventory ({allMaterials.length} Items)</strong>
            <input
              type="text"
              className="search-input palette-search"
              placeholder="Filter materials..."
              value={paletteSearch}
              onChange={(e) => setPaletteSearch(e.target.value)}
            />
          </div>

          <div className="palette-grid">
            {filteredMaterials.map((mat) => (
              <button
                key={mat}
                type="button"
                className={`crafting-slot palette-item ${selectedMaterial === mat ? 'selected-mat' : ''}`}
                onClick={() => setSelectedMaterial(mat)}
                title={mat}
              >
                <ItemIcon name={mat} size={28} />
                <span className="slot-tooltip">{mat}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Crafted Inventory Bag */}
        {craftedHistory.length > 0 && (
          <div className="crafted-bag">
            <div className="palette-header">
              <strong>Your Crafted Inventory</strong>
              <button type="button" onClick={() => setCraftedHistory([])}>
                Empty Bag
              </button>
            </div>
            <div className="palette-grid">
              {craftedHistory.map((item) => (
                <div key={item.name} className="crafting-slot">
                  <ItemIcon name={item.name} size={30} />
                  <span className="output-count">{item.count}</span>
                  <span className="slot-tooltip">
                    {item.count}x {item.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </article>
    </section>
  );
}
