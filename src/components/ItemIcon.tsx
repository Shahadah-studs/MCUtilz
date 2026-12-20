interface ItemIconProps {
  name: string;
  size?: number;
}

export function ItemIcon({ name, size = 34 }: ItemIconProps) {
  const renderArt = () => {
    switch (name) {
      case 'Planks':
        return (
          <>
            <rect x="1" y="1" width="14" height="14" fill="#B88746" />
            <rect x="1" y="1" width="14" height="1" fill="#D4A359" />
            <rect x="1" y="4" width="14" height="1" fill="#8C622B" />
            <rect x="1" y="8" width="14" height="1" fill="#8C622B" />
            <rect x="1" y="12" width="14" height="1" fill="#8C622B" />
            <rect x="7" y="1" width="1" height="3" fill="#8C622B" />
            <rect x="11" y="5" width="1" height="3" fill="#8C622B" />
            <rect x="4" y="9" width="1" height="3" fill="#8C622B" />
          </>
        );
      case 'Stick':
        return (
          <>
            <rect x="11" y="2" width="2" height="2" fill="#8C622B" />
            <rect x="9" y="4" width="2" height="2" fill="#6E4B1E" />
            <rect x="7" y="6" width="2" height="2" fill="#8C622B" />
            <rect x="5" y="8" width="2" height="2" fill="#6E4B1E" />
            <rect x="3" y="10" width="2" height="2" fill="#8C622B" />
            <rect x="2" y="12" width="2" height="2" fill="#523614" />
          </>
        );
      case 'Diamond':
        return (
          <>
            <rect x="5" y="2" width="6" height="2" fill="#8CF4E2" />
            <rect x="3" y="4" width="10" height="3" fill="#4AEDD9" />
            <rect x="4" y="7" width="8" height="3" fill="#2BC7B5" />
            <rect x="5" y="10" width="6" height="2" fill="#1D9688" />
            <rect x="7" y="12" width="2" height="2" fill="#146E63" />
            <rect x="5" y="4" width="2" height="2" fill="#D4FFF8" />
          </>
        );
      case 'Iron Ingot':
        return (
          <>
            <rect x="4" y="4" width="8" height="2" fill="#FFFFFF" />
            <rect x="3" y="6" width="10" height="4" fill="#D8D8D8" />
            <rect x="2" y="10" width="12" height="2" fill="#9E9E9E" />
            <rect x="4" y="5" width="6" height="1" fill="#E6E6E6" />
          </>
        );
      case 'Cobblestone':
        return (
          <>
            <rect x="1" y="1" width="14" height="14" fill="#545454" />
            <rect x="2" y="2" width="5" height="4" fill="#B5B5B5" />
            <rect x="8" y="2" width="6" height="5" fill="#474747" />
            <rect x="2" y="7" width="6" height="4" fill="#3D3D3D" />
            <rect x="9" y="8" width="5" height="6" fill="#BDBDBD" />
            <rect x="2" y="12" width="6" height="2" fill="#A6A6A6" />
          </>
        );
      case 'Redstone':
        return (
          <>
            <rect x="6" y="3" width="4" height="2" fill="#FF3333" />
            <rect x="4" y="5" width="8" height="4" fill="#D90000" />
            <rect x="3" y="9" width="10" height="3" fill="#990000" />
            <rect x="6" y="6" width="2" height="2" fill="#FF8080" />
          </>
        );
      case 'Obsidian':
        return (
          <>
            <rect x="1" y="1" width="14" height="14" fill="#1B1229" />
            <rect x="3" y="3" width="4" height="3" fill="#3B2754" />
            <rect x="9" y="4" width="4" height="4" fill="#100A1A" />
            <rect x="4" y="9" width="5" height="4" fill="#2C1D40" />
            <rect x="10" y="10" width="3" height="3" fill="#4D336E" />
          </>
        );
      case 'Book':
        return (
          <>
            <rect x="3" y="2" width="10" height="12" fill="#6B3E1D" />
            <rect x="4" y="3" width="8" height="10" fill="#8C5227" />
            <rect x="5" y="4" width="6" height="8" fill="#F2EAD8" />
            <rect x="4" y="2" width="2" height="12" fill="#4A2912" />
          </>
        );
      case 'Chest':
        return (
          <>
            <rect x="2" y="2" width="12" height="12" fill="#A67432" />
            <rect x="2" y="2" width="12" height="1" fill="#4A3214" />
            <rect x="2" y="13" width="12" height="1" fill="#4A3214" />
            <rect x="2" y="2" width="1" height="12" fill="#4A3214" />
            <rect x="13" y="2" width="1" height="12" fill="#4A3214" />
            <rect x="2" y="6" width="12" height="1" fill="#4A3214" />
            <rect x="7" y="5" width="2" height="3" fill="#D9D9D9" />
          </>
        );
      case 'Crafting Table':
        return (
          <>
            <rect x="1" y="1" width="14" height="4" fill="#8C5227" />
            <rect x="3" y="2" width="2" height="2" fill="#4A2912" />
            <rect x="7" y="2" width="2" height="2" fill="#4A2912" />
            <rect x="11" y="2" width="2" height="2" fill="#4A2912" />
            <rect x="1" y="5" width="14" height="10" fill="#B88746" />
            <rect x="4" y="6" width="3" height="4" fill="#6E4B1E" />
            <rect x="9" y="6" width="3" height="4" fill="#6E4B1E" />
          </>
        );
      case 'Shield':
        return (
          <>
            <rect x="3" y="2" width="10" height="9" fill="#B88746" />
            <rect x="4" y="11" width="8" height="2" fill="#D8D8D8" />
            <rect x="6" y="13" width="4" height="2" fill="#D8D8D8" />
            <rect x="3" y="2" width="10" height="1" fill="#FFFFFF" />
            <rect x="7" y="4" width="2" height="6" fill="#545454" />
          </>
        );
      case 'Piston':
        return (
          <>
            <rect x="1" y="1" width="14" height="4" fill="#B88746" />
            <rect x="1" y="5" width="14" height="10" fill="#595959" />
            <rect x="5" y="7" width="6" height="5" fill="#D90000" />
          </>
        );
      case 'Sticky Piston':
        return (
          <>
            <rect x="1" y="1" width="14" height="2" fill="#76BA47" />
            <rect x="1" y="3" width="14" height="2" fill="#B88746" />
            <rect x="1" y="5" width="14" height="10" fill="#595959" />
            <rect x="5" y="7" width="6" height="5" fill="#D90000" />
          </>
        );
      case 'Enchanting Table':
        return (
          <>
            <rect x="1" y="6" width="14" height="9" fill="#1B1229" />
            <rect x="1" y="5" width="14" height="2" fill="#B32424" />
            <rect x="2" y="6" width="2" height="2" fill="#4AEDD9" />
            <rect x="12" y="6" width="2" height="2" fill="#4AEDD9" />
            <rect x="5" y="2" width="6" height="3" fill="#F2EAD8" />
          </>
        );
      case 'Hopper':
        return (
          <>
            <rect x="2" y="2" width="12" height="4" fill="#4A4A4A" />
            <rect x="4" y="6" width="8" height="4" fill="#3B3B3B" />
            <rect x="6" y="10" width="4" height="4" fill="#2B2B2B" />
            <rect x="4" y="3" width="8" height="2" fill="#1A1A1A" />
          </>
        );
      case 'Coal':
        return (
          <>
            <rect x="4" y="3" width="8" height="10" fill="#262626" />
            <rect x="3" y="5" width="10" height="6" fill="#1C1C1C" />
            <rect x="5" y="4" width="3" height="2" fill="#4A4A4A" />
            <rect x="8" y="8" width="3" height="3" fill="#121212" />
          </>
        );
      case 'Torch':
        return (
          <>
            <rect x="7" y="2" width="2" height="2" fill="#FFF275" />
            <rect x="6" y="4" width="4" height="2" fill="#FF9900" />
            <rect x="7" y="6" width="2" height="8" fill="#8C622B" />
            <rect x="7" y="10" width="2" height="4" fill="#6E4B1E" />
          </>
        );
      case 'Furnace':
        return (
          <>
            <rect x="1" y="1" width="14" height="14" fill="#595959" />
            <rect x="3" y="3" width="10" height="3" fill="#2B2B2B" />
            <rect x="4" y="8" width="8" height="6" fill="#1F1F1F" />
            <rect x="5" y="10" width="6" height="3" fill="#FF6600" />
          </>
        );
      case 'Wool':
        return (
          <>
            <rect x="1" y="1" width="14" height="14" fill="#F2F2F2" />
            <rect x="2" y="2" width="5" height="5" fill="#FFFFFF" />
            <rect x="8" y="3" width="5" height="4" fill="#DCDCDC" />
            <rect x="3" y="9" width="6" height="4" fill="#E3E3E3" />
          </>
        );
      case 'Bed':
        return (
          <>
            <rect x="1" y="5" width="4" height="5" fill="#FFFFFF" />
            <rect x="5" y="5" width="10" height="5" fill="#C92A2A" />
            <rect x="1" y="10" width="14" height="2" fill="#B88746" />
            <rect x="1" y="12" width="2" height="3" fill="#6E4B1E" />
            <rect x="13" y="12" width="2" height="3" fill="#6E4B1E" />
          </>
        );
      case 'String':
        return (
          <>
            <rect x="4" y="2" width="2" height="4" fill="#F5F5F5" />
            <rect x="6" y="5" width="4" height="2" fill="#DCDCDC" />
            <rect x="9" y="7" width="2" height="4" fill="#F5F5F5" />
            <rect x="5" y="11" width="4" height="2" fill="#DCDCDC" />
          </>
        );
      case 'Bow':
        return (
          <>
            <rect x="4" y="2" width="3" height="2" fill="#8C622B" />
            <rect x="7" y="4" width="2" height="2" fill="#8C622B" />
            <rect x="9" y="6" width="2" height="4" fill="#8C622B" />
            <rect x="7" y="10" width="2" height="2" fill="#8C622B" />
            <rect x="4" y="12" width="3" height="2" fill="#8C622B" />
            <rect x="4" y="4" width="1" height="8" fill="#E6E6E6" />
          </>
        );
      case 'Arrow':
        return (
          <>
            <rect x="11" y="2" width="3" height="3" fill="#D8D8D8" />
            <rect x="9" y="5" width="2" height="2" fill="#8C622B" />
            <rect x="7" y="7" width="2" height="2" fill="#8C622B" />
            <rect x="5" y="9" width="2" height="2" fill="#8C622B" />
            <rect x="2" y="11" width="3" height="3" fill="#F5F5F5" />
          </>
        );
      case 'Bucket':
        return (
          <>
            <rect x="3" y="4" width="10" height="2" fill="#FFFFFF" />
            <rect x="4" y="6" width="8" height="6" fill="#D8D8D8" />
            <rect x="5" y="12" width="6" height="2" fill="#B0B0B0" />
            <rect x="5" y="5" width="6" height="2" fill="#4A4A4A" />
          </>
        );
      case 'Compass':
        return (
          <>
            <rect x="4" y="2" width="8" height="12" fill="#D8D8D8" />
            <rect x="2" y="4" width="12" height="8" fill="#D8D8D8" />
            <rect x="4" y="4" width="8" height="8" fill="#262626" />
            <rect x="7" y="4" width="2" height="4" fill="#FF3333" />
            <rect x="7" y="8" width="2" height="4" fill="#FFFFFF" />
          </>
        );
      case 'Clock':
        return (
          <>
            <rect x="4" y="2" width="8" height="12" fill="#F2C12E" />
            <rect x="2" y="4" width="12" height="8" fill="#F2C12E" />
            <rect x="4" y="4" width="8" height="8" fill="#2E6BFF" />
            <rect x="7" y="5" width="2" height="2" fill="#FFF066" />
          </>
        );
      case 'Gold Ingot':
        return (
          <>
            <rect x="4" y="4" width="8" height="2" fill="#FFF066" />
            <rect x="3" y="6" width="10" height="4" fill="#F2C12E" />
            <rect x="2" y="10" width="12" height="2" fill="#B8860B" />
          </>
        );
      case 'Apple':
        return (
          <>
            <rect x="7" y="2" width="2" height="2" fill="#593D29" />
            <rect x="9" y="2" width="2" height="2" fill="#5D9B37" />
            <rect x="4" y="4" width="8" height="8" fill="#D92626" />
            <rect x="3" y="6" width="10" height="5" fill="#B81D1D" />
            <rect x="5" y="5" width="2" height="2" fill="#FF8080" />
          </>
        );
      case 'Golden Apple':
        return (
          <>
            <rect x="7" y="2" width="2" height="2" fill="#593D29" />
            <rect x="4" y="4" width="8" height="8" fill="#F2C12E" />
            <rect x="3" y="6" width="10" height="5" fill="#D4A017" />
            <rect x="5" y="5" width="2" height="2" fill="#FFF799" />
          </>
        );
      case 'Anvil':
        return (
          <>
            <rect x="2" y="3" width="12" height="3" fill="#3B3B3B" />
            <rect x="6" y="6" width="4" height="4" fill="#292929" />
            <rect x="3" y="10" width="10" height="4" fill="#3B3B3B" />
          </>
        );
      case 'Stone':
        return (
          <>
            <rect x="1" y="1" width="14" height="14" fill="#595959" />
            <rect x="3" y="3" width="6" height="2" fill="#B5B5B5" />
            <rect x="7" y="8" width="6" height="2" fill="#3D3D3D" />
            <rect x="2" y="11" width="5" height="2" fill="#3D3D3D" />
          </>
        );
      case 'Redstone Torch':
        return (
          <>
            <rect x="6" y="3" width="4" height="4" fill="#FF2A2A" />
            <rect x="7" y="4" width="2" height="2" fill="#FF9999" />
            <rect x="7" y="7" width="2" height="7" fill="#8C622B" />
          </>
        );
      case 'Redstone Repeater':
        return (
          <>
            <rect x="1" y="10" width="14" height="4" fill="#595959" />
            <rect x="3" y="6" width="2" height="4" fill="#FF2A2A" />
            <rect x="11" y="6" width="2" height="4" fill="#FF2A2A" />
            <rect x="5" y="9" width="6" height="1" fill="#D90000" />
          </>
        );
      case 'Redstone Comparator':
        return (
          <>
            <rect x="1" y="10" width="14" height="4" fill="#595959" />
            <rect x="7" y="4" width="2" height="4" fill="#FF2A2A" />
            <rect x="3" y="7" width="2" height="3" fill="#FF2A2A" />
            <rect x="11" y="7" width="2" height="3" fill="#FF2A2A" />
          </>
        );
      case 'Nether Quartz':
        return (
          <>
            <rect x="6" y="3" width="4" height="3" fill="#FFFFFF" />
            <rect x="4" y="6" width="8" height="4" fill="#EAE3D2" />
            <rect x="5" y="10" width="6" height="3" fill="#CFC5B0" />
          </>
        );
      case 'Observer':
      case 'Dispenser':
      case 'Dropper':
        return (
          <>
            <rect x="1" y="1" width="14" height="14" fill="#4D4D4D" />
            <rect x="3" y="4" width="3" height="3" fill="#171717" />
            <rect x="10" y="4" width="3" height="3" fill="#171717" />
            <rect x="4" y="9" width="8" height="3" fill="#1F1F1F" />
            <rect x="7" y="10" width="2" height="2" fill="#FF2A2A" />
          </>
        );
      case 'TNT':
        return (
          <>
            <rect x="1" y="1" width="14" height="14" fill="#D92626" />
            <rect x="1" y="5" width="14" height="6" fill="#F2F2F2" />
            <rect x="3" y="7" width="10" height="2" fill="#141414" />
          </>
        );
      case 'Beacon':
        return (
          <>
            <rect x="1" y="1" width="14" height="14" fill="#BEE8F5" />
            <rect x="4" y="4" width="8" height="8" fill="#4AEDD9" />
            <rect x="2" y="12" width="12" height="3" fill="#1B1229" />
          </>
        );
      default: {
        const color = name.includes('Redstone')
          ? '#D90000'
          : name.includes('Diamond')
          ? '#4AEDD9'
          : name.includes('Gold')
          ? '#F2C12E'
          : name.includes('Iron')
          ? '#E6E6E6'
          : name.includes('Emerald')
          ? '#3BA55C'
          : name.includes('Lapis')
          ? '#265CFF'
          : name.includes('Leather')
          ? '#9E5B34'
          : name.includes('Stone')
          ? '#4D4D4D'
          : name.includes('Slime')
          ? '#76BA47'
          : name.includes('Ender')
          ? '#2BC7B5'
          : name.includes('Nether Star')
          ? '#FFF799'
          : name.includes('Glass')
          ? '#BEE8F5'
          : name.includes('Paper')
          ? '#F5F5F5'
          : name.includes('Gunpowder')
          ? '#3B3B3B'
          : name.includes('Sand')
          ? '#E3D59E'
          : '#B88746';

        if (name.includes('Pickaxe')) {
          return (
            <>
              <rect x="4" y="2" width="8" height="2" fill={color} />
              <rect x="2" y="4" width="3" height="2" fill={color} />
              <rect x="11" y="4" width="3" height="2" fill={color} />
              <rect x="7" y="4" width="2" height="10" fill="#8C622B" />
            </>
          );
        }
        if (name.includes('Axe')) {
          return (
            <>
              <rect x="4" y="2" width="5" height="5" fill={color} />
              <rect x="3" y="3" width="2" height="4" fill={color} />
              <rect x="7" y="4" width="2" height="10" fill="#8C622B" />
            </>
          );
        }
        if (name.includes('Shovel')) {
          return (
            <>
              <rect x="6" y="2" width="4" height="4" fill={color} />
              <rect x="7" y="6" width="2" height="8" fill="#8C622B" />
            </>
          );
        }
        if (name.includes('Hoe')) {
          return (
            <>
              <rect x="4" y="2" width="5" height="2" fill={color} />
              <rect x="4" y="4" width="2" height="1" fill={color} />
              <rect x="7" y="2" width="2" height="12" fill="#8C622B" />
            </>
          );
        }
        if (name.includes('Sword')) {
          return (
            <>
              <rect x="7" y="1" width="2" height="9" fill={color} />
              <rect x="4" y="10" width="8" height="2" fill="#6E4B1E" />
              <rect x="7" y="12" width="2" height="3" fill="#8C622B" />
            </>
          );
        }
        if (name.includes('Helmet')) {
          return (
            <>
              <rect x="3" y="3" width="10" height="4" fill={color} />
              <rect x="3" y="7" width="3" height="4" fill={color} />
              <rect x="10" y="7" width="3" height="4" fill={color} />
            </>
          );
        }
        if (name.includes('Chestplate')) {
          return (
            <>
              <rect x="2" y="3" width="4" height="3" fill={color} />
              <rect x="10" y="3" width="4" height="3" fill={color} />
              <rect x="4" y="4" width="8" height="9" fill={color} />
            </>
          );
        }
        if (name.includes('Leggings')) {
          return (
            <>
              <rect x="4" y="3" width="8" height="3" fill={color} />
              <rect x="4" y="6" width="3" height="8" fill={color} />
              <rect x="9" y="6" width="3" height="8" fill={color} />
            </>
          );
        }
        if (name.includes('Boots')) {
          return (
            <>
              <rect x="3" y="7" width="4" height="6" fill={color} />
              <rect x="9" y="7" width="4" height="6" fill={color} />
            </>
          );
        }
        if (name.includes('Block')) {
          return (
            <>
              <rect x="1" y="1" width="14" height="14" fill={color} />
              <rect x="1" y="1" width="14" height="2" fill="#FFFFFF" opacity="0.4" />
              <rect x="1" y="13" width="14" height="2" fill="#000000" opacity="0.3" />
            </>
          );
        }
        return (
          <>
            <rect x="3" y="3" width="10" height="10" fill={color} />
            <rect x="5" y="5" width="4" height="4" fill="#FFFFFF" opacity="0.35" />
          </>
        );
      }
    }
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-label={name}
    >
      {renderArt()}
    </svg>
  );
}
