import React, { useState, useMemo } from 'react';
import { Plus, Trash2, Edit2, Check, X, RotateCcw, Search, Trophy, CheckSquare, Square } from 'lucide-react';
import { useWheel } from '../../contexts/WheelContext';
import { useLanguage } from '../../contexts/LanguageContext';
import Button from '../UI/Button';
import './Controller.css';

export default function ItemList() {
  const { items, addItem, editItem, removeItem, clearAllItems, resetItemsDefault, toggleCanWin, setAllCanWin } = useWheel();
  const { t } = useLanguage();

  const [inputVal, setInputVal] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editVal, setEditVal] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    if (inputVal.trim()) {
      addItem(inputVal.trim());
      setInputVal('');
    }
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setEditVal(item.label);
  };

  const saveEdit = (id) => {
    if (editVal.trim()) {
      editItem(id, editVal.trim());
    }
    setEditingId(null);
  };

  // Filter items based on search query
  const filteredItems = useMemo(() => {
    if (!searchQuery.trim()) return items;
    const query = searchQuery.toLowerCase().trim();
    return items.filter((item) => item.label.toLowerCase().includes(query));
  }, [items, searchQuery]);

  // Count eligible winners (canWin !== false)
  const eligibleCount = useMemo(() => {
    return items.filter((item) => item.canWin !== false).length;
  }, [items]);

  const allFilteredCanWin = useMemo(() => {
    if (filteredItems.length === 0) return false;
    return filteredItems.every((item) => item.canWin !== false);
  }, [filteredItems]);

  const handleToggleSelectAll = () => {
    const targetIds = filteredItems.map((item) => item.id);
    setAllCanWin(!allFilteredCanWin, targetIds);
  };

  return (
    <div className="controller-item-list">
      {/* Add Single Item Form */}
      <form onSubmit={handleAdd} className="add-item-form">
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder={t('addItemPlaceholder')}
          className="item-input"
        />
        <Button type="submit" variant="primary" size="sm" icon={Plus}>
          {t('add')}
        </Button>
      </form>

      {/* Search Input Bar */}
      <div className="item-search-box">
        <Search size={14} className="search-icon" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={t('searchPlaceholder')}
          className="item-search-input"
        />
        {searchQuery && (
          <button type="button" className="clear-search-btn" onClick={() => setSearchQuery('')}>
            <X size={14} />
          </button>
        )}
      </div>

      {/* Winner Adjustment Header & Actions */}
      <div className="winner-adjust-bar">
        <div className="winner-count-info">
          <Trophy size={14} className="trophy-badge-icon" />
          <span>
            {eligibleCount}/{items.length} {t('canWinLabel')}
          </span>
        </div>
        <button
          type="button"
          className="select-all-win-btn"
          onClick={handleToggleSelectAll}
          title={allFilteredCanWin ? t('disallowAllWin') : t('allowAllWin')}
        >
          {allFilteredCanWin ? <CheckSquare size={14} /> : <Square size={14} />}
          <span>{allFilteredCanWin ? t('disallowAllWin') : t('allowAllWin')}</span>
        </button>
      </div>

      {/* Items Summary Header */}
      <div className="items-header-bar">
        <span>
          {filteredItems.length} {t('itemsCount')} {searchQuery ? `(filter)` : ''}
        </span>
        <div className="items-header-actions">
          <Button variant="ghost" size="sm" onClick={resetItemsDefault} icon={RotateCcw} title="Reset Default">
            Reset
          </Button>
          <Button variant="destructive" size="sm" onClick={clearAllItems} icon={Trash2}>
            {t('clearAll')}
          </Button>
        </div>
      </div>

      {/* Item Entries */}
      <div className="items-scroll-container">
        {filteredItems.length === 0 ? (
          <p className="no-items-text">{searchQuery ? 'Tidak ada item yang cocok.' : t('noItems')}</p>
        ) : (
          filteredItems.map((item, idx) => {
            const canWin = item.canWin !== false;
            return (
              <div key={item.id} className={`item-row ${!canWin ? 'item-disabled-win' : ''}`}>
                <span className="item-index">{idx + 1}.</span>

                {editingId === item.id ? (
                  <div className="item-edit-group">
                    <input
                      type="text"
                      value={editVal}
                      onChange={(e) => setEditVal(e.target.value)}
                      className="item-edit-input"
                      autoFocus
                    />
                    <button className="item-icon-btn save-btn" onClick={() => saveEdit(item.id)}>
                      <Check size={16} />
                    </button>
                    <button className="item-icon-btn cancel-btn" onClick={() => setEditingId(null)}>
                      <X size={16} />
                    </button>
                  </div>
                ) : (
                  <>
                    <span className="item-label" onClick={() => startEdit(item)}>
                      {item.label}
                    </span>
                    <div className="item-row-actions">
                      {/* Checkbox to control winning eligibility */}
                      <label
                        className={`can-win-checkbox-wrap ${canWin ? 'active' : 'disabled'}`}
                        title={canWin ? 'Bisa Menang (Klik untuk nonaktifkan)' : 'Tidak Bisa Menang (Klik untuk aktifkan)'}
                      >
                        <input
                          type="checkbox"
                          checked={canWin}
                          onChange={() => toggleCanWin(item.id)}
                          className="can-win-checkbox"
                        />
                        <span className="can-win-custom-check">
                          <Trophy size={12} />
                        </span>
                      </label>

                      <button className="item-icon-btn" onClick={() => startEdit(item)} title="Edit">
                        <Edit2 size={14} />
                      </button>
                      <button className="item-icon-btn delete-btn" onClick={() => removeItem(item.id)} title="Hapus">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
