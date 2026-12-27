import { IconSearch, IconClose } from '../common/Icons';

export default function SearchBar({ value, onChange, placeholder = 'Search products, finishes, categories...' }) {
  return (
    <div className="store-search-wrap">
      <IconSearch size={18} className="store-search-icon" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Search store products"
        className="store-search-input"
      />
      {value && (
        <button
          type="button"
          className="store-search-clear"
          onClick={() => onChange('')}
          aria-label="Clear search query"
        >
          <IconClose size={15} />
        </button>
      )}
    </div>
  );
}
